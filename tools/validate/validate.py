#!/usr/bin/env python3
# SPDX-License-Identifier: MPL-2.0
# SPDX-FileCopyrightText: 2026 AhaOrbis contributors
"""AhaOrbis content validator (spec 04 §4.7, spec 02 §2.6).

Treats every input file as UNTRUSTED (pull requests come from strangers):
  * YAML is parsed as YAML 1.2 safe (no tags, no sexagesimal numbers, no yes/no booleans);
  * `verify.sympy` strings are checked against a strict allowlist before evaluation and run
    under a CPU time limit; they are never passed to eval()/sympify() unchecked.

Usage:
  validate.py [ROOT]            validate curriculum + content under ROOT (default: repo root)
  validate.py --coverage        also print the release-gate report (R1-R6) per programme
  validate.py --gate            exit non-zero if a release gate fails (use on release branches)
  validate.py --selftest        run fixtures: valid-*.yaml must pass, invalid-*.yaml must fail
Exit status: 0 = no errors, 1 = errors (or gate failures with --gate).
"""
from __future__ import annotations

import argparse
import json
import math
import re
import signal
import sys
from collections import defaultdict
from pathlib import Path

from jsonschema import Draft202012Validator
from ruamel.yaml import YAML
from ruamel.yaml.error import YAMLError
from ruamel.yaml.events import AliasEvent, MappingEndEvent, MappingStartEvent, SequenceEndEvent, SequenceStartEvent

REPO = Path(__file__).resolve().parents[2]

# ---------------------------------------------------------------- reporting
class Report:
    def __init__(self):
        self.items: list[tuple[str, str, str]] = []

    def err(self, where, msg):
        self.items.append(("ERROR", str(where), msg))

    def warn(self, where, msg):
        self.items.append(("WARN", str(where), msg))

    @property
    def errors(self):
        return [i for i in self.items if i[0] == "ERROR"]

    def dump(self, stream=sys.stdout):
        for lvl, where, msg in self.items:
            print(f"{lvl:5} {where}: {msg}", file=stream)


MAX_YAML_BYTES = 1 << 20   # largest legitimate data file today is ~70 kB
MAX_ALIASES = 500
MAX_FLOW_DEPTH = 64        # `[[[[...` nesting; the YAML scanner is super-linear in it (1000 levels: seconds)
MAX_INDENT = 200           # block nesting by indentation



def _strip_enumerators(t):
    """Drop list enumerators such as "a)" or "1)" (at the start or after ; : .) when no parenthesis is open."""
    out, depth, k = [], 0, 0
    while k < len(t):
        m = re.match(r"[A-Za-z0-9]{1,2}\)", t[k:])
        prev = t[:k].rstrip()
        if m and depth == 0 and (not prev or prev[-1] in ";:."):
            k += m.end()
            continue
        c = t[k]
        depth += (c == "(") - (c == ")" and depth > 0)
        out.append(c)
        k += 1
    return "".join(out)

def check_text_rules(text: str) -> str | None:
    """Spec 04 §4.1 rule 4: UTF-8 without BOM, LF line endings, no tabs."""
    if text.startswith("\ufeff"):
        return "byte-order mark at the start of the file"
    if "\r" in text:
        return "CR characters (use LF line endings)"
    if "\t" in text:
        return "tab characters (spec 04 §4.1)"
    return None


SVG_FORBIDDEN = re.compile(
    r"<\s*(script|foreignObject|iframe|object|embed|audio|video|link|meta|style\b[^>]*@import)|\bon[a-z]+\s*=|javascript:|<!ENTITY|<!DOCTYPE[^>]*\[|"
    r"(?:href|src)\s*=\s*[\"']\s*(?!#|data:image/(?:png|jpeg|webp);)[^\"']", re.I)
SVG_EXTERNAL = re.compile(r"(?:https?:)?//[A-Za-z0-9.-]+\.[A-Za-z]{2,}", re.I)
SVG_XMLNS = re.compile(r"xmlns(?::\w+)?\s*=\s*[\"'][^\"']*[\"']", re.I)
MAX_SVG_BYTES = 1 << 20


def check_svg(data: bytes) -> str | None:
    """A lesson SVG is static art: no script, no event handlers, no external references (privacy: no tracking pixels)."""
    if len(data) > MAX_SVG_BYTES:
        return f"SVG larger than {MAX_SVG_BYTES} bytes"
    t = SVG_XMLNS.sub("", data.decode("utf-8", errors="replace"))
    t = re.sub(r"<!--.*?-->", "", t, flags=re.S)
    if SVG_FORBIDDEN.search(t):
        return "SVG contains script, event handlers, embedded objects or non-local references"
    if SVG_EXTERNAL.search(t):
        return "SVG refers to an external address"
    return None


def check_yaml_limits(text: str) -> str | None:
    """Return a problem description, or None. Guards against alias bombs ("billion laughs") and huge files.

    Aliases are allowed (generated files use them) but an alias may not appear inside an anchored
    collection, so expansion never nests, and there may be at most MAX_ALIASES of them.
    """
    if len(text.encode("utf-8")) > MAX_YAML_BYTES:
        return f"file larger than {MAX_YAML_BYTES} bytes"
    # cheap pre-scan BEFORE the real parser: deeply nested flow collections make it take minutes.
    # Quoting is ignored on purpose (over-estimates, never under-estimates); only *net* open brackets count.
    depth = 0
    for ch in text:
        if ch in "[{":
            depth += 1
            if depth > MAX_FLOW_DEPTH:
                return f"flow collections nested deeper than {MAX_FLOW_DEPTH}"
        elif ch in "]}" and depth:
            depth -= 1
    for line in text.splitlines():
        if len(line) - len(line.lstrip(" ")) > MAX_INDENT:
            return f"indentation deeper than {MAX_INDENT} columns"
    y = YAML(typ="safe")
    anchored, aliases = [], 0
    for ev in y.parse(text):
        if isinstance(ev, (MappingStartEvent, SequenceStartEvent)):
            anchored.append(ev.anchor is not None)
        elif isinstance(ev, (MappingEndEvent, SequenceEndEvent)):
            anchored.pop()
        elif isinstance(ev, AliasEvent):
            aliases += 1
            if any(anchored):
                return "alias inside an anchored collection (nested expansion is not allowed)"
            if aliases > MAX_ALIASES:
                return f"more than {MAX_ALIASES} YAML aliases"
    return None


def load_yaml(path: Path, rep: Report):
    y = YAML(typ="safe")  # YAML 1.2; duplicate keys raise
    try:
        if path.stat().st_size > MAX_YAML_BYTES:
            rep.err(path, f"YAML error: file larger than {MAX_YAML_BYTES} bytes")
            return None
        text = path.read_text(encoding="utf-8")
        problem = check_text_rules(text) or check_yaml_limits(text)
        if problem:
            rep.err(path, f"YAML error: {problem}")
            return None
        return y.load(text)
    except RecursionError:
        rep.err(path, "YAML error: nesting too deep")
        return None
    except (YAMLError, UnicodeDecodeError, OSError) as e:
        rep.err(path, f"YAML error: {str(e).splitlines()[0] if str(e) else e}")
        return None


_SCHEMAS: dict = {}


def schema_check(data, schema_path: Path, where, rep: Report):
    key = str(schema_path)
    if key not in _SCHEMAS:  # build once: re-reading and re-compiling a 100 kB schema per file made the run crawl
        _SCHEMAS[key] = Draft202012Validator(json.loads(schema_path.read_text(encoding="utf-8")))
    v = _SCHEMAS[key]
    ok = True
    for e in sorted(v.iter_errors(data), key=lambda e: [str(p) for p in e.path]):
        loc = "/".join(str(p) for p in e.path) or "(root)"
        rep.err(where, f"schema: {loc}: {e.message[:220]}")
        ok = False
    return ok

# ---------------------------------------------------------------- safe expression evaluation
ALLOWED_NAMES = {"sqrt", "sin", "cos", "tan", "cot", "asin", "acos", "atan", "log", "ln", "exp", "pi", "E",
                 "Rational", "binomial", "factorial", "Abs", "floor", "ceiling", "Min", "Max", "gcd", "lcm",
                 "Sum", "Product", "oo"}
CHARS = re.compile(r"^[0-9A-Za-z_+\-*/^().,\s=<>!]*$")


class Timeout(Exception):
    pass


def _alarm(_s, _f):
    raise Timeout()


class time_limit:
    """CPU-bound sections of untrusted maths must never run unbounded (SIGALRM, main thread only).

    sympy sometimes swallows the exception raised by the alarm and returns a junk value (seen: a
    zero-precision number), so the handler also records that it fired and `__exit__` raises
    `Timeout` even when the body returned normally.
    """

    def __init__(self, seconds: int = 3):
        self.seconds = seconds
        self.fired = False

    def _handler(self, _s, _f):
        self.fired = True
        raise Timeout()

    def __enter__(self):
        self.old = signal.signal(signal.SIGALRM, self._handler)
        signal.alarm(self.seconds)
        return self

    def __exit__(self, exc_type, exc, tb):
        signal.alarm(0)
        signal.signal(signal.SIGALRM, self.old)
        if self.fired and exc_type is None:
            raise Timeout()
        return False


def safe_sympy(expr: str, variables: list[str] | None = None, seconds: int = 3):
    """Parse a restricted expression. Returns a sympy object or raises ValueError."""
    import sympy as sp
    from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application
    if len(expr) > 300 or not CHARS.match(expr) or "__" in expr or re.search(r"[A-Za-z_0-9)\]]\s*\.\s*[A-Za-z_]", expr):
        raise ValueError("expression uses characters outside the allowed grammar")
    names = set(re.findall(r"[A-Za-z_][A-Za-z_0-9]*", expr))
    allowed = ALLOWED_NAMES | set(variables or [])
    # single-letter names are treated as free symbols (x, n, k, ...)
    bad = {n for n in names if n not in allowed and len(n) > 1}
    if bad:
        raise ValueError(f"names not allowed: {sorted(bad)}")
    glob: dict = {}
    exec("from sympy import *", glob)  # noqa: S102 - fixed constant string, no user input
    glob["__builtins__"] = {}
    local = {"ln": sp.log, "cot": sp.cot}
    old = signal.signal(signal.SIGALRM, _alarm)
    signal.alarm(seconds)
    try:
        return parse_expr(expr.replace("^", "**"), local_dict=local, global_dict=glob,
                          transformations=standard_transformations + (implicit_multiplication_application,))
    except Timeout:
        raise ValueError("evaluation timed out")
    except Exception as e:  # noqa: BLE001
        raise ValueError(f"cannot parse: {type(e).__name__}")
    finally:
        signal.alarm(0)
        signal.signal(signal.SIGALRM, old)


def equivalent(a, b, seconds: int = 3) -> bool:
    import sympy as sp
    old = signal.signal(signal.SIGALRM, _alarm)
    signal.alarm(seconds)
    try:
        return sp.simplify(a - b) == 0
    except Timeout:
        return False
    except Exception:  # noqa: BLE001 - pathological input: fail closed (reported as "not equivalent")
        return False
    finally:
        signal.alarm(0)
        signal.signal(signal.SIGALRM, old)

# ---------------------------------------------------------------- lesson checks
_CMP = re.compile(r"^(.+?)(<=|>=|!=|==|<|>)(.+)$")


def check_gen(s: dict, rep, where) -> None:
    """Parametric steps (`gen`): independent sympy check of the generator (the browser engine has its own JS evaluator and test).
    Every placeholder must be defined, every expression must parse in the strict grammar, and random draws must give finite answers
    that differ from every listed wrong answer. This proves the generator is well-formed, not that its pedagogy is right."""
    import random
    import sympy as sp
    g = s["gen"]
    names = list(g["vars"]) + list(g.get("derive", {}))
    if len(set(names)) != len(names):
        rep.err(where(s), "gen: variable names repeat between vars and derive"); return
    texts = [g["prompt"], g.get("on_correct", "")] + list(g.get("hints", [])) + [w["feedback"] for w in g.get("wrong", [])]
    for m in sorted({m for t in texts for m in re.findall(r"\{([a-z=])\}", t)}):
        if m != "=" and m not in names:
            rep.err(where(s), f"gen: placeholder {{{m}}} is not a variable")
    for k in g["vars"]:
        lo, hi = g["vars"][k]
        if lo > hi:
            rep.err(where(s), f"gen: empty range for {k}"); return
    try:
        derive = {k: safe_sympy(e, names) for k, e in g.get("derive", {}).items()}
        value = safe_sympy(g["value"], names)
        wrong = [safe_sympy(w["value"], names) for w in g.get("wrong", [])]
        conds = []
        for c in g.get("where", []):
            m = _CMP.match(c)
            if not m:
                raise ValueError("bad where")
            conds.append((safe_sympy(m.group(1), names), m.group(2), safe_sympy(m.group(3), names)))
    except ValueError as e:
        rep.err(where(s), f"gen: {e}"); return
    rnd, ok = random.Random(7), 0
    syms = [sp.Symbol(k) for k in names]
    fn = lambda e: sp.lambdify(syms, e, "math")  # noqa: E731 - numeric evaluation only; e comes from safe_sympy
    dfs = [fn(derive[k]) for k in g.get("derive", {})]
    vf, wfs, cfs = fn(value), [fn(w) for w in wrong], [(fn(a), o, fn(b)) for a, o, b in conds]
    ops = {"<": lambda a, b: a < b, ">": lambda a, b: a > b, "<=": lambda a, b: a <= b, ">=": lambda a, b: a >= b, "==": lambda a, b: a == b, "!=": lambda a, b: a != b}
    nvars = len(g["vars"])
    for _ in range(300):
        vals = [rnd.randint(*g["vars"][k]) for k in g["vars"]] + [0] * len(dfs)
        try:
            for i, f in enumerate(dfs):
                vals[nvars + i] = f(*vals)
            if not all(ops[o](a(*vals), b(*vals)) for a, o, b in cfs):
                continue
            val = vf(*vals)
            if not isinstance(val, (int, float)) or val != val or abs(val) == float("inf"):
                raise ValueError
            for w in wfs:
                w(*vals)
        except (ValueError, ZeroDivisionError, OverflowError):
            rep.err(where(s), "gen: expression is not a finite number for some draw"); return
        ok += 1
    if ok < 20:
        rep.err(where(s), f"gen: constraints leave almost no valid draws ({ok} of 300)")


ALLOWED = {
    "explain": {"panels", "puzzle"},
    "numeric": {"answer", "gen"},
    "expression": {"answer"},
    "choice": {"options", "select", "answer"},
    "reorder": {"items", "answer"},
    "match": {"left", "right", "answer"},
    "categorize": {"items", "categories", "answer"},
    "fill": {"text", "blanks", "answer"},
    "text": {"answer"},
    "select-text": {"tokens", "answer"},
    "hotspot": {"image", "regions", "answer"},
    "manipulate": {"widget", "props", "answer", "exploratory", "predict"},
    "plot": {"widget", "props", "answer", "predict"},
    "code": {"language", "starter", "tests"},
    "reflect": {"rubric", "model_response"},
}
COMMON = {"id", "type", "phase", "prompt", "serves", "difficulty", "hints", "on_correct", "on_wrong",
          "alt_text", "media", "review_card", "verify"}
GRADED = {"numeric", "expression", "choice", "reorder", "match", "categorize", "fill", "text", "select-text", "hotspot", "plot", "code"}


def is_graded(step) -> bool:
    """Spec 02 §2.9: every type except explain and reflect; `manipulate` counts when it has an answer."""
    t = step.get("type")
    return t in GRADED or (t == "manipulate" and "answer" in step)


def prose_strings(step):
    for k in ("prompt", "on_correct", "model_response", "text"):
        if isinstance(step.get(k), str):
            yield k, step[k]
    for i, h in enumerate(step.get("hints", []) or []):
        yield f"hints[{i}]", h
    for i, w in enumerate(step.get("on_wrong", []) or []):
        yield f"on_wrong[{i}].feedback", w.get("feedback", "")
    for i, o in enumerate(step.get("options", []) or []):
        yield f"options[{i}].text", o.get("text", "")
        if o.get("feedback"):
            yield f"options[{i}].feedback", o["feedback"]


def check_lesson(lesson, path, rep: Report, prog=None, registry_codes=None, all_progs=None, structural_only=False):
    steps = lesson["steps"]
    where = lambda s=None: f"{path}" + (f" step {s['id']}" if s else "")
    ids = [s["id"] for s in steps]
    if len(ids) != len(set(ids)):
        rep.err(where(), "duplicate step ids")
    if ids != [f"s{i}" for i in range(1, len(ids) + 1)]:
        rep.warn(where(), "step ids are not s1..sn in order (allowed only if gaps come from retired steps)")
    mis = {m["id"] for m in lesson["misconceptions"]}
    used_mis = set()
    media_ids = {}
    union = set()
    ro = lesson["lang"].startswith("ro")

    if steps and steps[0]["type"] == "explain":
        rep.err(where(steps[0]), "lesson must not open with an explain step (spec 03 §3.2)")
    if steps and steps[0]["phase"] == "formalize":
        rep.err(where(steps[0]), "formalize cannot be the first phase")
    phases = {s["phase"] for s in steps}
    for need in ("hook", "discover", "transfer"):
        if need not in phases:
            rep.err(where(), f"missing required phase: {need}")
    if not any(is_graded(s) for s in steps):
        rep.err(where(), "lesson has no graded step")

    last_diff = 0
    for s in steps:
        t = s["type"]
        extra = set(s) - COMMON - ALLOWED[t]
        if extra:
            rep.err(where(s), f"fields not allowed for type {t}: {sorted(extra)}")
        if "gen" in s:
            check_gen(s, rep, where)
        for k in ("answer",):
            if t in GRADED and t not in ("code",) and k not in s:
                rep.err(where(s), "graded step needs an answer")
        for m in s.get("media", []) or []:
            if m["id"] in media_ids:
                rep.err(where(s), f"duplicate media id {m['id']}")
            media_ids[m["id"]] = m
            if not structural_only:
                base = Path(path).parent.resolve()
                asset = (base / m["src"]).resolve()
                if base != asset and base not in asset.parents:
                    rep.err(where(s), f"media src escapes the lesson directory: {m['src']}")
                elif not asset.is_file():
                    rep.err(where(s), f"media file missing: {m['src']}")
                elif asset.suffix.lower() == ".svg":
                    problem = check_svg(asset.read_bytes()[:MAX_SVG_BYTES + 1])
                    if problem:
                        rep.err(where(s), f"media {m['src']}: {problem}")
        if "alt_text" not in s and re.search(r"!\[[^\]]*\]\(", s["prompt"]):
            rep.err(where(s), "prompt embeds an image but step has no alt_text")
        for x in s.get("serves", []) or []:
            union.add(x)
            if prog is not None and x not in prog["_cs"]:
                rep.err(where(s), f"unknown CS {x} for programme {prog['programme']['id']}")
        for k, txt in prose_strings(s):
            if "<" in txt and re.search(r"</?[A-Za-z][^>]*>", txt):
                rep.err(where(s), f"{k}: raw HTML is not allowed")
            if re.search(r"https?://", txt) and t != "explain":
                rep.err(where(s), f"{k}: external links are allowed only in explain steps")
            if ro:
                if re.search(r"[şţŞŢ]", txt):
                    rep.err(where(s), f"{k}: cedilla diacritics (ş ţ); use comma-below ș ț")
                stripped = re.sub(r"\$\$.*?\$\$|\$[^$]*\$", "", txt, flags=re.S)
                if re.search(r"(?<![\w.])\d+\.\d+(?![\w.])", stripped):
                    rep.warn(where(s), f"{k}: decimal point in Romanian prose (use decimal comma)")
        d = s.get("difficulty")
        if d is not None:
            if s["phase"] in ("discover", "transfer") and d < last_diff - 1:
                rep.warn(where(s), "difficulty drops by more than 1 inside discover/transfer")
            last_diff = d
        for w in s.get("on_wrong", []) or []:
            if "misconception" in w:
                used_mis.add(w["misconception"])
                if w["misconception"] not in mis:
                    rep.err(where(s), f"unknown misconception {w['misconception']}")
        # per-type structural checks
        a = s.get("answer", {})
        if t == "choice":
            oids = [o["id"] for o in s["options"]]
            if len(oids) != len(set(oids)):
                rep.err(where(s), "duplicate option ids")
            for c in a.get("correct", []):
                if c not in oids:
                    rep.err(where(s), f"correct option {c} does not exist")
            otexts = [" ".join(str(o.get("text", "")).split()) for o in s["options"]]
            if len(otexts) != len(set(otexts)):
                rep.err(where(s), "duplicate option text (two options read the same)")
            if len(s["options"]) >= 3 and len(s.get("answer", {}).get("correct", [])) == 1:
                ck = s["answer"]["correct"][0]
                lens = {o["id"]: len(str(o.get("text", ""))) for o in s["options"]}
                others = [v for k, v in lens.items() if k != ck]
                if others and lens.get(ck, 0) > 30 and lens[ck] > 1.5 * max(others):
                    rep.warn(where(s), "correct option is more than 1.5x longer than every distractor (length gives the answer away)")
            if s.get("select", "single") == "single" and len(a.get("correct", [])) != 1:
                rep.err(where(s), "select=single needs exactly one correct option")
            for o in s["options"]:
                if "misconception" in o:
                    used_mis.add(o["misconception"])
                    if o["misconception"] not in mis:
                        rep.err(where(s), f"option {o['id']}: unknown misconception")
                if o["id"] not in a.get("correct", []) and "feedback" not in o:
                    rep.warn(where(s), f"distractor {o['id']} has no feedback (spec 03 §3.3)")
        elif t == "reorder":
            iid = [i["id"] for i in s["items"]]
            if sorted(a.get("order", [])) != sorted(iid) or len(set(iid)) != len(iid):
                rep.err(where(s), "answer.order must be a permutation of item ids")
        elif t == "match":
            L = {i["id"] for i in s["left"]}; R = {i["id"] for i in s["right"]}
            ls = [p["left"] for p in a.get("pairs", [])]
            if set(ls) != L or len(ls) != len(L):
                rep.err(where(s), "every left item must appear in exactly one pair")
            for p in a.get("pairs", []):
                if p["right"] not in R:
                    rep.err(where(s), f"pair references unknown right id {p['right']}")
        elif t == "categorize":
            I = {i["id"] for i in s["items"]}; C = {i["id"] for i in s["categories"]}
            if set(a.get("assign", {})) != I:
                rep.err(where(s), "assign must cover exactly the item ids")
            for v in a.get("assign", {}).values():
                if v not in C:
                    rep.err(where(s), f"assign references unknown category {v}")
        elif t == "fill":
            holes = set(re.findall(r"\{\{([a-z0-9-]+)\}\}", s["text"]))
            blanks = {b["id"] for b in s["blanks"]}
            ab = {b["id"] for b in a.get("blanks", [])}
            if holes != blanks or ab != blanks:
                rep.err(where(s), "text placeholders, blanks and answer.blanks must have the same ids")
        elif t == "select-text":
            T = {i["id"] for i in s["tokens"]}
            if not set(a.get("select", [])) <= T:
                rep.err(where(s), "answer.select references unknown token ids")
        elif t == "hotspot":
            m = media_ids.get(s["image"])
            if not m or m["kind"] != "image":
                rep.err(where(s), "hotspot.image must reference an image in this step's media")
            R = {r["id"] for r in s["regions"]}
            if not set(a.get("regions", [])) <= R:
                rep.err(where(s), "answer.regions references unknown region ids")
        elif t == "manipulate":
            if "answer" not in s and not s.get("exploratory"):
                rep.err(where(s), "manipulate needs an answer or exploratory: true")
        elif t == "code":
            if not any(not x.get("hidden") for x in s["tests"]):
                rep.warn(where(s), "code step has no visible test")
        # answer-key verification
        v = s.get("verify")
        if t in ("numeric", "expression"):
            if v is None:
                (rep.err if lesson["status"] in ("pilot", "released") else rep.warn)(where(s), "no verify.sympy derivation for the answer key")
            else:
                verify_key(s, rep, where(s))
        elif v is not None:
            rep.err(where(s), "verify is only valid on numeric and expression steps")
        if t == "numeric" and s.get("hints"):
            val = a.get("value")
            last = s["hints"][-1]
            if val is not None and re.search(rf"(?<![\d,.]){re.escape(str(val))}(?![\d])", last):
                rep.warn(where(s), "last hint appears to contain the answer (spec 03 §3.4)")
    unused = mis - used_mis
    for m in sorted(unused):
        rep.warn(where(), f"misconception {m} is declared but never used")
    if set(lesson["serves"]) != union and not (not union and structural_only):
        rep.err(where(), f"lesson.serves != union of step.serves (extra in lesson: {sorted(set(lesson['serves']) - union)}, missing: {sorted(union - set(lesson['serves']))})")
    if prog is not None:
        pid = prog["programme"]
        for c in lesson["concepts"]:
            if c not in prog["_nodes"]:
                rep.err(where(), f"unknown concept {c}")
        if lesson["programme"] != pid["id"]:
            rep.err(where(), "lesson.programme does not match the programme file")
        if lesson["grade"] not in pid["grades"]:
            rep.err(where(), f"grade {lesson['grade']} not in programme grades {pid['grades']}")
        want = f"{pid['country'].lower()}-{pid['discipline']}-{lesson['grade'].lower()}-"
        if not lesson["id"].startswith(want):
            rep.err(where(), f"lesson id must start with {want}")
        if registry_codes is not None and pid["discipline"] not in registry_codes:
            rep.err(where(), f"discipline {pid['discipline']} is not in curriculum/disciplines.yaml")
    for ex in lesson.get("also_serves", []) or []:
        p2 = (all_progs or {}).get(ex["programme"])
        if all_progs is not None and not p2:
            rep.err(where(), f"also_serves: unknown programme {ex['programme']}")
        elif p2:
            for c in ex["serves"]:
                if c not in p2["_cs"]:
                    rep.err(where(), f"also_serves: unknown CS {c} in {ex['programme']}")
    return union


PANEL_SIZE = {"standard": 1, "extended": 3}


def panel_for(lesson, discipline_panel: str) -> str:
    """Extended panel when the discipline requires it or the lesson carries content_notes (spec 08 §8.8)."""
    return "extended" if discipline_panel == "extended" or lesson.get("content_notes") else "standard"


def check_review(l, where, rep, reviewers, panel_kind, discipline):
    """Reviewer independence and qualification for pilot/released lessons (spec 08 §8.8)."""
    if l["status"] not in ("pilot", "released"):
        return
    by_id = {r["id"]: r for r in (reviewers or [])}
    author_ids = {a.get("id") for a in l["authors"] if a.get("id")}
    author_names = {a["name"].strip().lower() for a in l["authors"]}
    seen = set()
    for r in l.get("reviewers", []):
        rid = r.get("id")
        if not rid:
            rep.err(where, f"reviewer {r['name']!r} has no `id`; reviewers must be in governance/reviewers.yaml")
            continue
        reg = by_id.get(rid)
        if reg is None:
            rep.err(where, f"reviewer {rid!r} is not in governance/reviewers.yaml")
            continue
        if reg["status"] != "active":
            rep.err(where, f"reviewer {rid!r} is not active")
        if discipline not in reg["disciplines"]:
            rep.err(where, f"reviewer {rid!r} is not registered for discipline {discipline!r}")
        if rid in author_ids or reg["name"].strip().lower() in author_names:
            rep.err(where, f"reviewer {rid!r} is also an author; review must be independent")
        seen.add(rid)
    need = PANEL_SIZE.get(panel_kind, 1)
    if len(seen) < need:
        rep.err(where, f"{panel_kind} review panel needs {need} distinct registered reviewer(s), found {len(seen)}")


def review_unit_tests() -> int:
    """Synthetic cases for check_review (the fixtures cannot carry the registry)."""
    reg = [
        {"id": "ana", "name": "Ana", "disciplines": ["mat"], "status": "active", "since": "2026-01-01"},
        {"id": "bob", "name": "Bob", "disciplines": ["mat"], "status": "active", "since": "2026-01-01"},
        {"id": "cip", "name": "Cip", "disciplines": ["mat"], "status": "active", "since": "2026-01-01"},
        {"id": "dan", "name": "Dan", "disciplines": ["ist"], "status": "active", "since": "2026-01-01"},
        {"id": "eli", "name": "Eli", "disciplines": ["mat"], "status": "inactive", "since": "2026-01-01"},
    ]
    def lesson(revs, authors=({"name": "Zed", "id": "zed"},), status="released"):
        return {"status": status, "authors": list(authors), "reviewers": [{"name": r, "id": r} for r in revs]}
    cases = [
        ("one registered reviewer, standard", lesson(["ana"]), "standard", "mat", False),
        ("no reviewers", lesson([]), "standard", "mat", True),
        ("unregistered reviewer", lesson(["zzz"]), "standard", "mat", True),
        ("wrong discipline", lesson(["dan"]), "standard", "mat", True),
        ("inactive reviewer", lesson(["eli"]), "standard", "mat", True),
        ("author reviews own lesson", lesson(["ana"], authors=({"name": "Ana", "id": "ana"},)), "standard", "mat", True),
        ("extended needs 3", lesson(["ana", "bob"]), "extended", "mat", True),
        ("extended with 3", lesson(["ana", "bob", "cip"]), "extended", "mat", False),
        ("same reviewer thrice is one", lesson(["ana", "ana", "ana"]), "extended", "mat", True),
        ("draft needs nothing", lesson([], status="draft"), "extended", "mat", False),
    ]
    bad = 0
    for name, l, kind, disc, should_fail in cases:
        rep = Report(); check_review(l, "unit", rep, reg, kind, disc)
        ok = bool(rep.errors) == should_fail
        print(f"{'ok  ' if ok else 'FAIL'} review: {name}")
        bad += 0 if ok else 1
    return bad


def verify_key(s, rep, where):
    import sympy as sp
    if "answer" not in s:  # reported separately ("graded step needs an answer"); do not crash on it
        return
    a = s["answer"]
    expr = s["verify"]["sympy"]
    try:
        if s["type"] == "numeric":
            with time_limit(5):
                got = sp.N(safe_sympy(expr), 15)
            if not math.isfinite(float(got)):
                rep.err(where, "verify.sympy is not a finite number")
                return
            tol = a.get("tolerance", 0)
            if abs(float(got) - float(a["value"])) > max(tol, 1e-9 * max(1.0, abs(float(a["value"])))):
                rep.err(where, f"verify.sympy gives {got}, key says {a['value']}")
            for w in s.get("on_wrong", []) or []:
                m = w.get("match")
                if isinstance(m, (int, float)) and not isinstance(m, bool) and abs(float(m) - float(a["value"])) <= max(tol, 1e-12):
                    rep.err(where, f"on_wrong match {m} equals the correct answer")
        else:
            vs = a["variables"]
            got = safe_sympy(expr, vs)
            key = safe_sympy(a["value"], vs)
            if not equivalent(got, key):
                rep.err(where, "verify.sympy is not equivalent to the answer key")
            for w in s.get("on_wrong", []) or []:
                m = w.get("match")
                if isinstance(m, str):
                    try:
                        if equivalent(safe_sympy(m, vs), key):
                            rep.err(where, f"on_wrong match '{m}' is equivalent to the correct answer")
                    except ValueError:
                        rep.warn(where, f"on_wrong match '{m}' is not parseable as an expression")
    except Timeout:
        rep.err(where, "verify: evaluation timed out")
    except (ValueError, TypeError, OverflowError, ZeroDivisionError) as e:
        rep.err(where, f"verify: {e if isinstance(e, ValueError) else 'derivation is not a finite real number or expression: ' + type(e).__name__}")

# ---------------------------------------------------------------- programme checks
def check_programme(p, path, rep, registry_codes):
    pid = p["programme"]
    cs_ids = [c["id"] for c in p["competente_specifice"]]
    if len(cs_ids) != len(set(cs_ids)):
        rep.err(path, "duplicate CS ids")
    cg = {c["id"] for c in p["competente_generale"]}
    for c in p["competente_specifice"]:
        if c["cg"] not in cg:
            rep.err(path, f"{c['id']}: unknown CG {c['cg']}")
        # the CG number is the second-to-last component (`IX.CS.3.2`, and `CS.1.2.1` for programe with a sub-level)
        if c["id"].split(".")[-2] != c["cg"].split(".")[1]:
            rep.err(path, f"{c['id']}: CS number does not match its CG {c['cg']}")
    doms = {d["id"]: d for d in p["domenii"]}
    nodes = {n["id"]: n for n in p["concepte"]}
    if len(nodes) != len(p["concepte"]):
        rep.err(path, "duplicate concept ids")
    covered, content_hit = set(), set()
    for n in nodes.values():
        if n["domain"] not in doms:
            rep.err(path, f"{n['id']}: unknown domain")
        for x in n["serves"]:
            covered.add(x)
            if x not in cs_ids:
                rep.err(path, f"{n['id']} serves unknown CS {x}")
        for q in n.get("prerequisites", []):
            if q not in nodes:
                rep.err(path, f"{n['id']}: unknown prerequisite {q}")
        for cv in n.get("covers", []):
            did, idx = cv.split(".")
            if did not in doms or not (1 <= int(idx) <= len(doms[did]["items"])):
                rep.err(path, f"{n['id']}: covers {cv} does not exist")
            else:
                content_hit.add(cv)
    state = {}  # 1 = on the current path, 2 = done; iterative so a long chain cannot exhaust the stack
    for root_node in nodes:
        if root_node in state:
            continue
        state[root_node] = 1
        stack = [(root_node, iter(nodes[root_node].get("prerequisites", [])))]
        while stack:
            u, it = stack[-1]
            for q in it:
                if q not in nodes:
                    continue
                if state.get(q) == 1:
                    rep.err(path, f"prerequisite cycle via {u} -> {q}")
                elif q not in state:
                    state[q] = 1
                    stack.append((q, iter(nodes[q].get("prerequisites", []))))
                    break
            else:
                state[u] = 2
                stack.pop()
    missing = sorted(set(cs_ids) - covered)
    for x in missing:
        rep.err(path, f"R1: CS {x} is not served by any concept node")
    all_items = {f"{d['id']}.{i+1}" for d in p["domenii"] for i in range(len(d["items"]))}
    for d in p["domenii"]:
        for i, it in enumerate(d["items"]):
            txt = _strip_enumerators(str(it))
            if txt.count("(") != txt.count(")"):
                rep.warn(f"{path} {d['id']}.{i+1}", "content item has unbalanced parentheses (extraction fragment or cut at the length limit; compare with the source before use)")
    for x in sorted(all_items - content_hit):
        rep.err(path, f"R4: content item {x} is not covered by any concept node")
    if registry_codes is not None and pid["discipline"] not in registry_codes:
        rep.err(path, f"discipline {pid['discipline']} not in registry")
    p["_cs"], p["_nodes"] = set(cs_ids), nodes

# ---------------------------------------------------------------- main
def gate_report(progs, lessons):
    out = {}
    for pid, p in progs.items():
        pl = [l for l in lessons if l["programme"] == pid]
        served_steps = defaultdict(int); served_lessons = defaultdict(set)
        node_lessons = defaultdict(set)
        for l in pl:
            if l["status"] != "released" or l.get("enrichment"):
                continue
            for s in l["steps"]:
                if is_graded(s):
                    for x in s.get("serves", []) or []:
                        served_steps[x] += 1; served_lessons[x].add(l["id"])
            for c in l["concepts"]:
                node_lessons[c].add(l["id"])
        meta = p["programme"]
        r = {
            "R1": all(any(c in n["serves"] for n in p["concepte"]) for c in p["_cs"]),
            "R2": all(node_lessons[n] for n in p["_nodes"]),
            "R3": all(served_steps[c] >= 3 and len(served_lessons[c]) >= 2 for c in p["_cs"]),
            "R4": True,
            "R5": True,
            "R6": meta["status"] == "official" and bool(meta["source"].get("order")),
        }
        r["_released_lessons"] = sum(1 for l in pl if l["status"] == "released")
        out[pid] = r
    return out


def seeded_without_programme(disciplines, progs) -> list[str]:
    """Registry codes marked `seeded` that no programme file uses (docs say every seeded discipline has one)."""
    used = {p["programme"]["discipline"] for p in progs.values()}
    return sorted(x["code"] for x in disciplines if x.get("status") == "seeded" and x["code"] not in used)


def run(root: Path, want_cov=False, gate=False) -> Report:
    rep = Report()
    cur_schema = root / "curriculum/schema/curriculum.schema.json"
    les_schema = root / "content/schema/lesson.schema.json"
    dis_schema = root / "curriculum/schema/disciplines.schema.json"
    codes = None
    dpath = root / "curriculum/disciplines.yaml"
    if dpath.exists():
        d = load_yaml(dpath, rep)
        if d is not None and schema_check(d, dis_schema, dpath, rep):
            codes = [x["code"] for x in d["disciplines"]]
            if len(codes) != len(set(codes)):
                rep.err(dpath, "duplicate discipline codes")
            areas = {a["id"] for a in d["areas"]}
            for x in d["disciplines"]:
                if x["area"] not in areas:
                    rep.err(dpath, f"{x['code']}: unknown area {x['area']}")
            codes = set(codes)
    panel_of = {}
    if dpath.exists() and d is not None and isinstance(d, dict) and "disciplines" in d:
        panel_of = {x["code"]: x.get("review_panel", "standard") for x in d["disciplines"]}
    reviewers = []
    rpath = root / "governance/reviewers.yaml"
    if rpath.exists():
        r = load_yaml(rpath, rep)
        if r is not None and schema_check(r, root / "governance/reviewers.schema.json", rpath, rep):
            reviewers = r["reviewers"]
            ids = [x["id"] for x in reviewers]
            if len(ids) != len(set(ids)):
                rep.err(rpath, "duplicate reviewer ids")
            for x in reviewers:
                for c in x["disciplines"]:
                    if codes is not None and c not in codes:
                        rep.err(rpath, f"{x['id']}: unknown discipline {c}")
    progs = {}
    for f in sorted((root / "curriculum").glob("*/*/programa.yaml")):
        if f.is_symlink():
            rep.err(f, "symlinks are not allowed in data directories")
            continue
        p = load_yaml(f, rep)
        if p is None or not schema_check(p, cur_schema, f, rep):
            continue
        check_programme(p, f, rep, codes)
        if p["programme"]["id"] in progs:
            rep.err(f, "duplicate programme id")
        progs[p["programme"]["id"]] = p
    if codes is not None and dpath.exists() and isinstance(d, dict):
        for c in seeded_without_programme(d["disciplines"], progs):
            rep.warn(dpath, f"discipline {c} has status 'seeded' but no programme file")
    lessons = []
    ids_seen = {}
    body_seen = {}
    clone_items = []
    clone_meta = []
    for f in sorted((root / "content").glob("*/*/*/*.yaml")):
        if "fixtures" in f.parts:
            continue
        if f.is_symlink():
            rep.err(f, "symlinks are not allowed in data directories")
            continue
        l = load_yaml(f, rep)
        if l is None or not schema_check(l, les_schema, f, rep):
            continue
        if f.stem != l["id"]:
            rep.err(f, "file name must equal lesson id")
        if f.parts[-4] != l["lang"]:
            rep.err(f, f"directory language {f.parts[-4]} != lesson lang {l['lang']}")
        key = (l["id"], l["lang"])
        if key in ids_seen:
            rep.err(f, f"duplicate lesson id also in {ids_seen[key]}")
        ids_seen[key] = f
        body = json.dumps([(st.get("type"), st.get("prompt"), st.get("options")) for st in l.get("steps", [])],
                          sort_keys=True, default=str)
        if body in body_seen:
            rep.warn(f, f"steps identical to {body_seen[body].name} (cloned lesson body: write programme-specific content)")
        else:
            body_seen[body] = f
            clone_items.append((l.get("programme"), lesson_shingles(l)))
            clone_meta.append((f, body))
        p = progs.get(l["programme"])
        if p is None:
            rep.err(f, f"unknown programme {l['programme']}")
            continue
        check_lesson(l, f, rep, prog=p, registry_codes=codes, all_progs=progs)
        disc = p["programme"]["discipline"]
        if f.parts[-3] != disc:
            rep.err(f, f"directory discipline {f.parts[-3]} != programme discipline {disc}")
        if f.parts[-2] != l["grade"].lower():
            rep.err(f, f"directory grade {f.parts[-2]} != lesson grade {l['grade'].lower()}")
        check_review(l, f, rep, reviewers, panel_for(l, panel_of.get(disc, "standard")), disc)
        lessons.append(l)
    for i, j, sim in near_clone_pairs(clone_items):
        if clone_meta[i][1] != clone_meta[j][1]:
            rep.warn(clone_meta[j][0], f"lesson text nearly identical to {clone_meta[i][0].name} (similarity {sim:.2f}): write programme-specific content")
    if want_cov or gate:
        cov = gate_report(progs, lessons)
        print("Release-gate report (spec 02 §2.6):")
        for pid, r in cov.items():
            flags = " ".join(f"{k}={'ok' if v else 'FAIL'}" for k, v in r.items() if not k.startswith("_"))
            print(f"  {pid}: {flags}  (released lessons: {r['_released_lessons']})")
            if gate and not all(v for k, v in r.items() if not k.startswith("_")):
                rep.err(pid, "release gate failed")
    print(f"Checked {len(progs)} programme(s), {len(lessons)} lesson(s).")
    return rep


def unit_tests() -> int:
    """Synthetic cases for checks the fixtures cannot reach (programme graph, gates, YAML limits, panel size)."""
    results = []

    def case(name, ok):
        results.append((name, bool(ok)))

    # panel selection (spec 08 §8.8)
    case("panel: standard discipline, no notes", panel_for({}, "standard") == "standard")
    case("panel: extended discipline", panel_for({}, "extended") == "extended")
    case("panel: content_notes force extended", panel_for({"content_notes": ["religion"]}, "standard") == "extended")
    case("panel: empty content_notes stays standard", panel_for({"content_notes": []}, "standard") == "standard")
    # graded steps (spec 02 §2.9)
    case("graded: numeric", is_graded({"type": "numeric"}))
    case("graded: explain and reflect are not", not is_graded({"type": "explain"}) and not is_graded({"type": "reflect"}))
    case("graded: manipulate needs an answer", is_graded({"type": "manipulate", "answer": {}}) and not is_graded({"type": "manipulate"}))
    # near-clone detection (4-gram Jaccard)
    def nc(text_a, text_b, pa="p1", pb="p2"):
        mk = lambda t: {"steps": [{"prompt": t, "options": ["unu doi trei patru", {"text": "cinci sase sapte opt"}]}]}
        return near_clone_pairs([(pa, lesson_shingles(mk(text_a))), (pb, lesson_shingles(mk(text_b)))])
    base_t = "calculati aria triunghiului cu baza de zece metri si inaltimea de cinci metri apoi explicati rezultatul obtinut"
    case("near-clone: one word changed is flagged", len(nc(base_t, base_t.replace("zece", "doisprezece"))) == 1)
    case("near-clone: unrelated lessons are not", not nc(base_t, "descrieti fotosinteza plantelor verzi si rolul clorofilei in procesul de crestere al frunzelor"))
    case("near-clone: same programme is skipped", not nc(base_t, base_t, "p1", "p1"))
    short = {"steps": [{"prompt": "doua trei patru cinci sase"}]}
    case("near-clone: short lessons are skipped", not near_clone_pairs([("p1", lesson_shingles(short)), ("p2", lesson_shingles(short))]) and lesson_shingles({}) == frozenset() and lesson_shingles({"steps": [None, {"prompt": 3}]}) == frozenset())
    # YAML limits (alias bombs, size)
    bomb = "a: &a [x, x]\nb: &b [*a, *a]\nc: &c [*b, *b]\nd: [*c, *c]\n"
    case("yaml: nested alias refused", check_yaml_limits(bomb) is not None)
    case("yaml: flat alias allowed", check_yaml_limits("a: &a [1, 2]\nb: *a\n") is None)
    case("yaml: too many aliases refused", check_yaml_limits("a: &a 1\n" + "".join(f"k{i}: *a\n" for i in range(MAX_ALIASES + 1))) is not None)
    case("yaml: deep flow nesting refused fast", check_yaml_limits("a: " + "[" * 5000 + "]" * 5000 + "\n") is not None)
    case("yaml: balanced brackets in prose are fine", check_yaml_limits("a: \"[x] {y} [z]\"\n") is None)
    case("yaml: deep indentation refused", check_yaml_limits("a:\n" + " " * (MAX_INDENT + 1) + "b: 1\n") is not None)
    case("text: tab refused", check_text_rules("a:\tb\n") is not None)
    case("text: CRLF refused", check_text_rules("a: 1\r\n") is not None)
    case("text: BOM refused", check_text_rules("\ufeffa: 1\n") is not None)
    case("text: plain LF accepted", check_text_rules("a: 1\nb: ș\n") is None)
    svg_ok = b'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1 1"><title>t</title><use xlink:href="#a"/><circle id="a" r="1"/></svg>'
    case("svg: plain figure accepted", check_svg(svg_ok) is None)
    for name, bad_svg in (("script", b"<svg><script>alert(1)</script></svg>"),
                          ("onload", b'<svg onload="x()"></svg>'),
                          ("external image", b'<svg><image href="https://tracker.example/p.gif"/></svg>'),
                          ("protocol-relative url", b'<svg><style>a{background:url(//t.example/x)}</style></svg>'),
                          ("javascript url", b'<svg><a href="javascript:x()"/></svg>'),
                          ("foreignObject", b"<svg><foreignObject/></svg>"),
                          ("entity", b'<!DOCTYPE svg [<!ENTITY a "b">]><svg/>')):
        case(f"svg: {name} refused", check_svg(bad_svg) is not None)
    case("yaml: oversize refused", check_yaml_limits("a: " + "x" * MAX_YAML_BYTES) is not None)
    # safe expression grammar
    for bad in ("__import__('os')", "x.__class__", "open('f')", "a" * 301, "lambda: 1"):
        try:
            safe_sympy(bad); case(f"safe_sympy refuses {bad[:20]!r}", False)
        except ValueError:
            case(f"safe_sympy refuses {bad[:20]!r}", True)
    # non-finite / non-real derivations must be an error, not a crash
    for expr in ("sqrt(-1)", "1/0", "oo"):
        rp = Report()
        verify_key({"type": "numeric", "answer": {"value": 1}, "verify": {"sympy": expr}}, rp, "unit")
        case(f"verify numeric {expr!r} is an error", bool(rp.errors))
    def spin(swallow):
        with time_limit(1):
            try:
                while True:
                    pass
            except Timeout:
                if not swallow:
                    raise
    for swallow in (False, True):
        try:
            spin(swallow); case(f"time_limit stops a busy loop (swallowed={swallow})", False)
        except Timeout:
            case(f"time_limit stops a busy loop (swallowed={swallow})", True)
    # programme graph checks
    def prog(**over):
        p = {"programme": {"id": "xx-mat-tc-ix", "discipline": "mat", "grades": ["IX"]},
             "competente_generale": [{"id": "CG.1", "text": "g"}],
             "competente_specifice": [{"id": "IX.CS.1.1", "cg": "CG.1", "text": "c"}, {"id": "IX.CS.1.2", "cg": "CG.1", "text": "c"}],
             "domenii": [{"id": "D1", "area": "a", "title": "t", "items": ["i1", "i2"]}],
             "concepte": [{"id": "a.one", "domain": "D1", "title": "1", "serves": ["IX.CS.1.1"], "covers": ["D1.1"]},
                          {"id": "a.two", "domain": "D1", "title": "2", "serves": ["IX.CS.1.2"], "covers": ["D1.2"], "prerequisites": ["a.one"]}]}
        p.update(over)
        return p

    def errs(p):
        rp = Report(); check_programme(p, "unit", rp, {"mat"}); return " | ".join(e[2] for e in rp.errors)
    case("programme: valid is clean", errs(prog()) == "")
    case("programme: cycle", "cycle" in errs(prog(concepte=[
        {"id": "a.one", "domain": "D1", "title": "1", "serves": ["IX.CS.1.1", "IX.CS.1.2"], "covers": ["D1.1", "D1.2"], "prerequisites": ["a.two"]},
        {"id": "a.two", "domain": "D1", "title": "2", "serves": ["IX.CS.1.2"], "prerequisites": ["a.one"]}])))
    case("programme: unknown prerequisite", "unknown prerequisite" in errs(prog(concepte=[
        {"id": "a.one", "domain": "D1", "title": "1", "serves": ["IX.CS.1.1", "IX.CS.1.2"], "covers": ["D1.1", "D1.2"], "prerequisites": ["a.zzz"]}])))
    case("programme: R1 unserved CS", "R1" in errs(prog(concepte=[
        {"id": "a.one", "domain": "D1", "title": "1", "serves": ["IX.CS.1.1"], "covers": ["D1.1", "D1.2"]}])))
    case("programme: R4 uncovered item", "R4" in errs(prog(concepte=[
        {"id": "a.one", "domain": "D1", "title": "1", "serves": ["IX.CS.1.1", "IX.CS.1.2"], "covers": ["D1.1"]}])))
    case("programme: covers out of range", "does not exist" in errs(prog(concepte=[
        {"id": "a.one", "domain": "D1", "title": "1", "serves": ["IX.CS.1.1", "IX.CS.1.2"], "covers": ["D1.1", "D1.2", "D1.9"]}])))
    case("programme: CS number must match its CG", "does not match its CG" in errs(prog(
        competente_specifice=[{"id": "IX.CS.2.1", "cg": "CG.1", "text": "c"}, {"id": "IX.CS.1.2", "cg": "CG.1", "text": "c"}])))
    long_chain = [{"id": f"a.n{i}", "domain": "D1", "title": "t", "serves": ["IX.CS.1.1", "IX.CS.1.2"], "covers": ["D1.1", "D1.2"],
                   **({"prerequisites": [f"a.n{i - 1}"]} if i else {})} for i in range(5000)]
    case("programme: 5000-node chain does not crash", errs(prog(concepte=long_chain)) == "")
    # release gates (spec 02 §2.6)
    p = prog(); p["_cs"] = {"IX.CS.1.1", "IX.CS.1.2"}; p["_nodes"] = {n["id"]: n for n in p["concepte"]}
    p["programme"].update(status="official", source={"order": "OMEC 1/2026"})
    def rel(i, cs, status="released", enrichment=False, concepts=("a.one", "a.two")):
        steps = [{"type": "numeric", "serves": [cs]}] * 3
        return {"id": f"l{i}", "programme": "xx-mat-tc-ix", "status": status, "enrichment": enrichment, "concepts": list(concepts), "steps": steps}
    g = gate_report({"xx-mat-tc-ix": p}, [rel(1, "IX.CS.1.1"), rel(2, "IX.CS.1.1"), rel(3, "IX.CS.1.2"), rel(4, "IX.CS.1.2")])["xx-mat-tc-ix"]
    case("gate: all six pass", all(v for k, v in g.items() if not k.startswith("_")))
    g = gate_report({"xx-mat-tc-ix": p}, [rel(1, "IX.CS.1.1"), rel(3, "IX.CS.1.2"), rel(4, "IX.CS.1.2")])["xx-mat-tc-ix"]
    case("gate: R3 needs two distinct lessons", not g["R3"])
    g = gate_report({"xx-mat-tc-ix": p}, [rel(1, "IX.CS.1.1", status="pilot"), rel(2, "IX.CS.1.2", status="pilot")])["xx-mat-tc-ix"]
    case("gate: R2 and R3 need released lessons", not g["R2"] and not g["R3"])
    g = gate_report({"xx-mat-tc-ix": p}, [rel(1, "IX.CS.1.1", enrichment=True)])["xx-mat-tc-ix"]
    case("gate: enrichment lessons do not count", not g["R2"])
    p["programme"]["source"] = {"order": None}
    case("gate: R6 needs an order", not gate_report({"xx-mat-tc-ix": p}, [])["xx-mat-tc-ix"]["R6"])
    bad = 0
    for name, ok in results:
        print(f"{'ok  ' if ok else 'FAIL'} unit: {name}")
        bad += 0 if ok else 1
    return bad


NEAR_CLONE_SIM = 0.6
NEAR_CLONE_MIN_SHINGLES = 8


def _texts(v):
    """All strings inside a prompt/options value (strings, lists, dicts), in a deterministic order."""
    if isinstance(v, str):
        return [v]
    if isinstance(v, (list, tuple)):
        return [t for x in v for t in _texts(x)]
    if isinstance(v, dict):
        return [t for k in sorted(v, key=str) for t in _texts(v[k])]
    return []


def lesson_shingles(l) -> frozenset:
    """4-gram word shingles of the prompts and options of a lesson's steps; tolerant of missing/odd fields."""
    steps = l.get("steps") if isinstance(l, dict) else None
    words = []
    for st in steps if isinstance(steps, list) else []:
        if isinstance(st, dict):
            for t in _texts(st.get("prompt")) + _texts(st.get("options")):
                words.extend(re.findall(r"\w+", t.lower()))
    return frozenset(" ".join(words[i:i + 4]) for i in range(len(words) - 3))


def near_clone_pairs(items, threshold=NEAR_CLONE_SIM, min_shingles=NEAR_CLONE_MIN_SHINGLES):
    """items: list of (programme, shingle set) in file order. Returns [(earlier, later, similarity)] for pairs in
    different programmes with Jaccard >= threshold. Inverted index: only lessons sharing a shingle are compared."""
    index = defaultdict(list)
    out = []
    for j, (prog, sh) in enumerate(items):
        if len(sh) < min_shingles:
            continue
        common = defaultdict(int)
        for g in sh:
            for i in index[g]:
                common[i] += 1
        for i in sorted(common):
            if items[i][0] == prog:
                continue
            sim = common[i] / (len(sh) + len(items[i][1]) - common[i])
            if sim >= threshold:
                out.append((i, j, sim))
        for g in sh:
            index[g].append(j)
    return out


def lesson_unit_tests() -> int:
    """Synthetic lessons for the cross-reference checks and warnings that the single-file fixtures cannot reach."""
    import copy
    prog = {"programme": {"id": "xx-mat-tc-ix", "discipline": "mat", "grades": ["IX"], "country": "xx"},
            "_cs": {"IX.CS.1.1", "IX.CS.1.2"}, "_nodes": {"a.one": {}, "a.two": {}}}
    other = {"programme": {"id": "xx-mat-tc-x", "discipline": "mat", "grades": ["X"], "country": "xx"}, "_cs": {"X.CS.1.1"}, "_nodes": {}}
    def num(i, phase, diff=None, **kw):
        st = {"id": f"s{i}", "type": "numeric", "phase": phase, "prompt": "2+2?", "serves": ["IX.CS.1.1"],
              "answer": {"value": 4}, "verify": {"sympy": "2+2"}, **kw}
        if diff is not None:
            st["difficulty"] = diff
        return st
    base = {"id": "xx-mat-ix-t-001", "lang": "ro", "status": "draft", "programme": "xx-mat-tc-ix", "grade": "IX",
            "concepts": ["a.one"], "serves": ["IX.CS.1.1"], "misconceptions": [], "authors": [{"name": "A"}],
            "steps": [num(1, "hook"), num(2, "discover"), num(3, "transfer")]}
    def run_case(mut, codes=frozenset({"mat"})):
        l = copy.deepcopy(base); mut(l)
        rp = Report()
        check_lesson(l, "/nonexistent/dir/x.yaml", rp, prog=prog, registry_codes=set(codes), all_progs={"xx-mat-tc-ix": prog, "xx-mat-tc-x": other})
        return rp
    def has(rp, text, level="ERROR"):
        return any(i[0] == level and text in i[2] for i in rp.items)
    cases = [
        ("lesson: base is clean", lambda: not run_case(lambda l: None).items),
        ("lesson: missing phase transfer", lambda: has(run_case(lambda l: l["steps"].pop()), "missing required phase: transfer")),
        ("lesson: no graded step", lambda: has(run_case(lambda l: l.update(steps=[
            {"id": "s1", "type": "reflect", "phase": "hook", "prompt": "x", "rubric": [], "serves": ["IX.CS.1.1"]},
            {"id": "s2", "type": "explain", "phase": "discover", "prompt": "x", "serves": ["IX.CS.1.1"]},
            {"id": "s3", "type": "explain", "phase": "transfer", "prompt": "x", "serves": ["IX.CS.1.1"]}])), "no graded step")),
        ("lesson: graded step without answer", lambda: has(run_case(lambda l: l["steps"][1].pop("answer")), "graded step needs an answer")),
        ("lesson: unknown CS", lambda: has(run_case(lambda l: (l["steps"][1].update(serves=["IX.CS.9.9"]), l.update(serves=["IX.CS.1.1", "IX.CS.9.9"]))), "unknown CS IX.CS.9.9")),
        ("lesson: serves must equal union of steps", lambda: has(run_case(lambda l: l.update(serves=["IX.CS.1.1", "IX.CS.1.2"])), "lesson.serves != union")),
        ("lesson: unknown concept", lambda: has(run_case(lambda l: l.update(concepts=["a.zzz"])), "unknown concept a.zzz")),
        ("lesson: programme mismatch", lambda: has(run_case(lambda l: l.update(programme="xx-mat-tc-x")), "does not match the programme file")),
        ("lesson: grade outside programme", lambda: has(run_case(lambda l: l.update(grade="X")), "not in programme grades")),
        ("lesson: id prefix", lambda: has(run_case(lambda l: l.update(id="xx-mat-x-t-001")), "lesson id must start with")),
        ("lesson: discipline not in registry", lambda: has(run_case(lambda l: None, codes={"zzz"}), "not in curriculum/disciplines.yaml")),
        ("lesson: also_serves unknown programme", lambda: has(run_case(lambda l: l.update(also_serves=[{"programme": "xx-nope", "serves": ["X.CS.1.1"]}])), "unknown programme")),
        ("lesson: also_serves unknown CS", lambda: has(run_case(lambda l: l.update(also_serves=[{"programme": "xx-mat-tc-x", "serves": ["X.CS.9.9"]}])), "unknown CS X.CS.9.9")),
        ("lesson: also_serves valid", lambda: not run_case(lambda l: l.update(also_serves=[{"programme": "xx-mat-tc-x", "serves": ["X.CS.1.1"]}])).errors),
        ("lesson: duplicate media id", lambda: has(run_case(lambda l: l["steps"][0].update(media=[
            {"id": "m1", "kind": "image", "src": "assets/a.png"}, {"id": "m1", "kind": "image", "src": "assets/b.png"}])), "duplicate media id")),
        ("lesson: media src escaping the lesson directory", lambda: has(run_case(lambda l: l["steps"][0].update(media=[
            {"id": "m1", "kind": "image", "src": "../../etc/passwd"}])), "escapes the lesson directory")),
        ("lesson: absolute media src escapes too", lambda: has(run_case(lambda l: l["steps"][0].update(media=[
            {"id": "m1", "kind": "image", "src": "/etc/passwd"}])), "escapes the lesson directory")),
        ("lesson: missing media file", lambda: has(run_case(lambda l: l["steps"][0].update(media=[
            {"id": "m1", "kind": "image", "src": "assets/none.png"}])), "media file missing")),
        ("lesson: image in prompt needs alt_text", lambda: has(run_case(lambda l: l["steps"][0].update(prompt="![f](assets/a.png)")), "no alt_text")),
        ("lesson: external link outside explain", lambda: has(run_case(lambda l: l["steps"][0].update(prompt="see https://example.org")), "external links")),
        ("lesson: pilot needs verify", lambda: has(run_case(lambda l: (l.update(status="pilot"), l["steps"][1].pop("verify"))), "no verify.sympy")),
        ("lesson: draft without verify is a warning", lambda: has(run_case(lambda l: l["steps"][1].pop("verify")), "no verify.sympy", "WARN")),
        ("lesson: step ids out of order warn", lambda: has(run_case(lambda l: l["steps"][2].update(id="s7")), "not s1..sn", "WARN")),
        ("lesson: decimal point in Romanian prose warns", lambda: has(run_case(lambda l: l["steps"][0].update(prompt="Are 3.5 m")), "decimal point", "WARN")),
        ("lesson: decimal point inside maths is fine", lambda: not has(run_case(lambda l: l["steps"][0].update(prompt="Are $3.5$ m")), "decimal point", "WARN")),
        ("lesson: difficulty drop warns", lambda: has(run_case(lambda l: (l["steps"][1].update(difficulty=4), l["steps"][2].update(difficulty=1))), "difficulty drops", "WARN")),
        ("lesson: last hint leaking the answer warns", lambda: has(run_case(lambda l: l["steps"][1].update(hints=["it is 4"])), "last hint", "WARN")),
        ("lesson: unused misconception warns", lambda: has(run_case(lambda l: l.update(misconceptions=[{"id": "m1", "description": "d"}])), "never used", "WARN")),
        ("lesson: code step without visible test warns", lambda: has(run_case(lambda l: l["steps"].append(
            {"id": "s4", "type": "code", "phase": "transfer", "prompt": "x", "serves": ["IX.CS.1.1"], "language": "python",
             "tests": [{"input": "1", "expected": "1", "hidden": True}]})), "no visible test", "WARN")),
        ("lesson: wrong numeric key", lambda: has(run_case(lambda l: l["steps"][1]["answer"].update(value=5)), "verify.sympy gives")),
        ("lesson: on_wrong equal to the key", lambda: has(run_case(lambda l: l["steps"][1].update(on_wrong=[{"match": 4, "feedback": "x"}])), "equals the correct answer")),
        ("lesson: verify on a non-numeric step", lambda: has(run_case(lambda l: l["steps"][0].update(
            type="text", answer={"accept": ["4"]}, verify={"sympy": "1"})), "verify is only valid")),
    ]
    bad = 0
    for name, fn in cases:
        try:
            ok = bool(fn())
        except Exception as e:  # noqa: BLE001 - a crash in a rule is a failed test, not a crashed selftest
            ok = False; name += f" (raised {type(e).__name__}: {e})"
        print(f"{'ok  ' if ok else 'FAIL'} {name}")
        bad += 0 if ok else 1
    # registry vs programmes
    discs = [{"code": "mat", "status": "seeded"}, {"code": "ant", "status": "seeded"}, {"code": "xyz", "status": "planned"}]
    progs = {"a": {"programme": {"discipline": "mat"}}}
    ok = seeded_without_programme(discs, progs) == ["ant"]
    print(f"{'ok  ' if ok else 'FAIL'} registry: a seeded discipline without a programme is reported")
    return bad + (0 if ok else 1)


def selftest(root: Path) -> int:
    """Each invalid-* fixture must fail AND for the reason it declares in `# expect: <text>`.

    Failing for some other reason (a schema change, a typo in the fixture) would otherwise leave a
    check silently untested.
    """
    fx = root / "content/schema/fixtures"
    les_schema = root / "content/schema/lesson.schema.json"
    bad = 0
    for f in sorted(fx.glob("*.yaml")):
        rep = Report()
        l = load_yaml(f, rep)
        if l is not None and schema_check(l, les_schema, f, rep):
            check_lesson(l, f, rep, structural_only=True)
        should_fail = f.name.startswith("invalid-")
        failed = bool(rep.errors)
        why = ""
        if should_fail:
            first = f.read_text(encoding="utf-8").splitlines()[0]
            if not first.startswith("# expect:"):
                ok, why = False, " (fixture has no '# expect:' line)"
            else:
                want = first[len("# expect:"):].strip().lower()
                ok = failed and any(want in str(e).lower() for e in rep.errors)
                if not ok:
                    why = f" (no error contains {want!r})"
        else:
            ok = not failed
        print(f"{'ok  ' if ok else 'FAIL'} {f.name}: {'errors' if failed else 'clean'}{why}")
        if not ok:
            bad += 1
            rep.dump()
    bad += review_unit_tests()
    bad += unit_tests()
    bad += lesson_unit_tests()
    return 1 if bad else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("root", nargs="?", default=str(REPO))
    ap.add_argument("--coverage", action="store_true")
    ap.add_argument("--gate", action="store_true")
    ap.add_argument("--selftest", action="store_true")
    a = ap.parse_args()
    root = Path(a.root)
    if a.selftest:
        sys.exit(selftest(root))
    rep = run(root, a.coverage, a.gate)
    rep.dump()
    print("OK" if not rep.errors else f"{len(rep.errors)} error(s)")
    sys.exit(1 if rep.errors else 0)


if __name__ == "__main__":
    main()

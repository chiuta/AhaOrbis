#!/usr/bin/env python3
# SPDX-License-Identifier: MPL-2.0
# SPDX-FileCopyrightText: 2026 AhaOrbis contributors
"""Answer-key audit: consistency checks on every graded step, independent of the browser engine.

What it proves: keys are internally consistent (answer ids exist, orders are permutations, a listed wrong answer is never
also the right one, blanks appear in the text, ...). What it does NOT prove: that the maths or the pedagogy is right.
Steps with `verify.sympy` are checked by validate.py; this tool reports how many steps have that independent check.

Usage: audit_keys.py [ROOT] [--strict]    (exit 1 on findings with --strict)"""
from __future__ import annotations
import re, sys, json
from collections import Counter
from pathlib import Path
from ruamel.yaml import YAML

ROOT = Path(sys.argv[1]) if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else Path(__file__).resolve().parents[2]
y = YAML(typ="safe")
finds: list[str] = []
tot, ver, kinds = Counter(), Counter(), Counter()

def ids(xs): return [x["id"] for x in xs or []]

def audit(lid: str, s: dict) -> None:
    t, a, w = s["type"], s.get("answer") or {}, (lambda m: finds.append(f"{lid}/{s['id']}: {m}"))
    tot[t] += 1
    if s.get("verify"): ver[t] += 1
    if t in ("numeric",):
        v = a.get("value")
        if not isinstance(v, (int, float)): w("numeric answer is not a number")
        for ow in s.get("on_wrong") or []:
            if isinstance(ow.get("match"), (int, float)) and isinstance(v, (int, float)) and abs(ow["match"] - v) < 1e-9: w(f"on_wrong matches the correct answer ({v})")
        if s.get("gen"): kinds["gen"] += 1
    elif t == "choice":
        o, c = ids(s.get("options")), a.get("correct") or []
        if len(set(o)) != len(o): w("duplicate option ids")
        if not c or any(x not in o for x in c): w("correct option id missing from options")
        if s.get("select") == "single" and len(c) > 1: w("single-select with several correct options")
        tx = [re.sub(r"\s+", " ", x["text"]).strip() for x in s.get("options") or []]
        if len(set(tx)) != len(tx): w("two options have identical text")
        for x in s.get("options") or []:
            if x["id"] in c and x.get("feedback"): w(f"correct option {x['id']} carries wrong-answer feedback")
    elif t == "reorder":
        if sorted(a.get("order") or []) != sorted(ids(s.get("items"))): w("order is not a permutation of items")
    elif t == "categorize":
        it, ca, asg = set(ids(s.get("items"))), set(ids(s.get("categories"))), a.get("assign") or {}
        if set(asg) != it: w("assign keys differ from items")
        if any(v not in ca for v in asg.values()): w("assign targets an unknown category")
    elif t == "match":
        L, R = set(ids(s.get("left"))), set(ids(s.get("right"))); ps = a.get("pairs") or []
        if {p["left"] for p in ps} != L: w("pairs do not cover every left item")
        if any(p["right"] not in R for p in ps): w("pair targets an unknown right item")
        if len({p["right"] for p in ps}) != len(ps): w("a right item is used twice")
    elif t == "fill":
        bl = a.get("blanks") or []; ph = set(re.findall(r"\{\{([a-z0-9-]+)\}\}", s.get("text", "")))
        if ph != {b["id"] for b in bl}: w("blanks differ from {{placeholders}} in text")
        if any(not b.get("accept") for b in bl): w("blank without accepted answers")
    elif t == "select-text":
        if any(x not in ids(s.get("tokens")) for x in a.get("select") or []): w("selected token id not in tokens")
    elif t == "hotspot":
        if any(x not in ids(s.get("regions")) for x in a.get("regions") or []): w("answer region not in regions")
    elif t == "text":
        if not a.get("accept"): w("text step without accepted answers")
    # hints that hand over the key verbatim defeat the ladder (reported, not an error)
    if t == "numeric" and isinstance(a.get("value"), (int, float)) and a["value"] not in (0, 1):
        pat = re.compile(r"(?<![\d.,])" + re.escape(str(a["value"]).rstrip("0").rstrip(".") if isinstance(a["value"], float) else str(a["value"])) + r"(?![\d.,])")
        for h in (s.get("hints") or [])[:1]:
            if pat.search(h) and not s.get("gen"): finds.append(f"{lid}/{s['id']}: first hint contains the answer (note)")

for f in sorted((ROOT / "content").glob("*/*/*/*.yaml")):
    if "schema" in f.parts: continue
    d = y.load(f.read_text(encoding="utf-8"))
    for s in d["steps"]: audit(d["id"], s)
g = sum(tot.values()); gv = sum(ver.values())
print(f"steps audited: {g}; with independent sympy check (verify): {gv}; parametric (gen): {kinds['gen']}")
print("by type:", ", ".join(f"{k} {tot[k]}" + (f" ({ver[k]} verified)" if ver[k] else "") for k in sorted(tot)))
real = [x for x in finds if not x.endswith("(note)")]
print(f"findings: {len(real)} problems, {len(finds) - len(real)} notes")
for x in finds[:40]: print(" -", x)
if "--strict" in sys.argv and real: sys.exit(1)

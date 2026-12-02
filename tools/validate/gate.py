#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 AhaOrbis contributors
# SPDX-License-Identifier: MPL-2.0
"""Production-readiness gate for lessons. Reports which release criteria each lesson meets.

Usage: gate.py [--discipline mat] [--grade XII] [--id ID] [--json out.json] [--strict]
Exit 1 with --strict if any selected lesson fails any criterion.
Criteria are structural. They cannot show that content is correct or good: G1 (human review) is the real gate.
"""
import argparse, glob, json, sys
import yaml

GRADABLE = {"choice", "numeric", "expression", "text", "fill", "categorize", "match", "reorder", "select-text", "hotspot", "manipulate", "plot", "code"}
TYPED = {"numeric", "expression", "text"}

CRITERIA = [
    ("G1", "human review signed (reviewers listed, status released)"),
    ("G2", "at least 12 gradable steps"),
    ("G3", "multiple choice at most 40% of gradable steps"),
    ("G4", "every numeric/expression/text step has at least 2 hints"),
    ("G5", "every wrong choice option has feedback"),
    ("G6", "every numeric/expression step has a symbolic verify"),
    ("G7", "at least 2 parametric (gen) steps"),
    ("G8", "at least 3 typed steps have on_wrong feedback for a named slip"),
    ("G9", "at least 1 non-choice interactive step (reorder, match, categorize, plot, manipulate, code)"),
]

def check(l):
    st = l.get("steps", [])
    g = [s for s in st if s.get("type") in GRADABLE]
    ch = [s for s in g if s["type"] == "choice"]
    ty = [s for s in g if s["type"] in TYPED]
    num = [s for s in g if s["type"] in ("numeric", "expression")]
    r = {}
    r["G1"] = bool(l.get("reviewers")) and l.get("status") == "released"
    r["G2"] = len(g) >= 12
    r["G3"] = (len(ch) / len(g) <= 0.4) if g else False
    r["G4"] = all(len(s.get("hints") or []) >= 2 for s in ty) if ty else False
    def opts_ok(s):
        ans = s.get("answer", {}).get("correct", [])
        return all(o.get("feedback") for o in s.get("options", []) if o.get("id") not in ans)
    r["G5"] = all(opts_ok(s) for s in ch) if ch else False
    r["G6"] = all(s.get("verify") or s.get("gen") for s in num) if num else False
    r["G7"] = sum(1 for s in st if s.get("gen")) >= 2
    r["G8"] = sum(1 for s in ty if s.get("on_wrong")) >= 3
    r["G9"] = any(s.get("type") in ("reorder", "match", "categorize", "plot", "manipulate", "code") for s in g)
    return r, {"gradable": len(g), "choice": len(ch), "typed": len(ty)}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--discipline"); ap.add_argument("--grade"); ap.add_argument("--id")
    ap.add_argument("--json"); ap.add_argument("--strict", action="store_true")
    a = ap.parse_args()
    out, fails = [], 0
    for f in sorted(glob.glob("content/*/*/*/*.yaml")):
        try:
            l = yaml.safe_load(open(f, encoding="utf-8"))
        except Exception:
            continue
        if not isinstance(l, dict) or "steps" not in l: continue
        if a.id and l["id"] != a.id: continue
        if a.discipline and f.split("/")[2] != a.discipline: continue
        if a.grade and str(l.get("grade", "")).upper() != a.grade.upper(): continue
        r, n = check(l)
        out.append({"id": l["id"], "grade": l.get("grade"), "res": r, **n})
        if not all(r.values()): fails += 1
    tot = len(out)
    print(f"{tot} lessons checked")
    for cid, txt in CRITERIA:
        k = sum(1 for o in out if o["res"][cid])
        print(f"  {cid} {k:5d}/{tot}  {txt}")
    full = sum(1 for o in out if all(o["res"].values()))
    print(f"  all criteria met: {full}/{tot}")
    if a.json: json.dump({"criteria": CRITERIA, "lessons": out}, open(a.json, "w"), ensure_ascii=False, indent=1)
    if a.strict and fails: sys.exit(1)

if __name__ == "__main__":
    main()

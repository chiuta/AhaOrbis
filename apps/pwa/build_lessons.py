#!/usr/bin/env python3
"""Bundle every lesson from content/ into apps/pwa/data/ (offline data for the web app and the mobile shells).
Writes data/index.json (disciplines + lesson list) and data/<discipline>.json (full lessons).
Usage: python3 -I apps/pwa/build_lessons.py"""
import json, pathlib, shutil
from ruamel.yaml import YAML
root = pathlib.Path(__file__).resolve().parents[2]
out = root / "apps/pwa/data"
shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True)
y = YAML(typ="safe")
reg = y.load((root / "curriculum/disciplines.yaml").read_text(encoding="utf-8"))
KEEP = ("id", "type", "prompt", "options", "answer", "hints", "on_correct", "on_wrong", "items", "categories", "left", "right", "difficulty")
by = {}
for f in sorted((root / "content").glob("*/*/*/*.yaml")):
    if "schema" in f.parts: continue
    d = y.load(f.read_text(encoding="utf-8"))
    by.setdefault(f.parts[-3], []).append({
        "id": d["id"], "title": d["title"], "lang": d.get("lang", "ro"), "grade": str(d.get("grade", f.parts[-2])), "min": d.get("estimated_minutes"),
        "steps": [{k: s[k] for k in KEEP if k in s} for s in d["steps"]]})
index = {"disciplines": [{"code": x["code"], "ro": x["ro"], "en": x["en"]} for x in reg["disciplines"] if x["code"] in by], "lessons": []}
for code, ls in by.items():
    for l in ls: index["lessons"].append({"id": l["id"], "t": l["title"], "d": code, "g": l["grade"], "l": l["lang"], "n": len(l["steps"])})
    (out / f"{code}.json").write_text(json.dumps(ls, ensure_ascii=False, separators=(",", ":"), default=str), encoding="utf-8")
(out / "index.json").write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("disciplines:", len(by), "lessons:", len(index["lessons"]), "KB:", sum(p.stat().st_size for p in out.glob("*.json")) // 1024)

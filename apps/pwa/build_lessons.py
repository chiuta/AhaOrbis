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
KEEP = ("id", "type", "prompt", "options", "answer", "hints", "on_correct", "on_wrong", "items", "categories", "left", "right", "difficulty", "review_card", "text", "blanks", "tokens", "regions", "image", "widget", "props", "exploratory", "gen", "predict", "panels", "puzzle", "language", "starter", "tests")
def step(s, f, lid):
    o = {k: s[k] for k in KEEP if k in s}
    ms = []
    for m in s.get("media") or []:
        src = (f.parent / m["src"]).resolve(); dst = out / "assets" / lid / src.name
        dst.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(src, dst)
        ms.append({k: m[k] for k in ("id", "kind", "alt", "transcript") if k in m} | {"src": f"data/assets/{lid}/{src.name}"})
    if ms: o["media"] = ms
    return o
by = {}
for f in sorted((root / "content").glob("*/*/*/*.yaml")):
    if "schema" in f.parts: continue
    d = y.load(f.read_text(encoding="utf-8"))
    by.setdefault(f.parts[-3], []).append({
        "id": d["id"], "title": d["title"], "lang": d.get("lang", "ro"), "grade": str(d.get("grade", f.parts[-2])), "min": d.get("estimated_minutes"), "concepts": list(d.get("concepts") or []), "serves": sorted({c for st in d["steps"] for c in (st.get("serves") or [])}),
        "steps": [step(s, f, d["id"]) for s in d["steps"]]})
assets = sorted(p.relative_to(out).as_posix() for p in (out / "assets").rglob("*") if p.is_file()) if (out / "assets").exists() else []
index = {"assets": ["data/" + a for a in assets], "disciplines": [{"code": x["code"], "ro": x["ro"], "en": x["en"]} for x in reg["disciplines"] if x["code"] in by], "lessons": []}
for code, ls in by.items():
    for l in ls: index["lessons"].append({"id": l["id"], "t": l["title"], "d": code, "g": l["grade"], "l": l["lang"], "n": len(l["steps"]), "c": l["concepts"], "s": l["serves"]})
    (out / f"{code}.json").write_text(json.dumps(ls, ensure_ascii=False, separators=(",", ":"), default=str), encoding="utf-8")
(out / "index.json").write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("disciplines:", len(by), "lessons:", len(index["lessons"]), "KB:", sum(p.stat().st_size for p in out.glob("*.json")) // 1024)

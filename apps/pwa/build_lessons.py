#!/usr/bin/env python3
"""Draft: bundle lessons from content/ into pwa/lessons.json (offline data for the PWA draft).
Usage: python3 -I apps/pwa/build_lessons.py [--limit N]   (default: the sample lesson only)"""
import json, sys, pathlib
from ruamel.yaml import YAML
root = pathlib.Path(__file__).resolve().parents[2]
limit = int(sys.argv[sys.argv.index("--limit") + 1]) if "--limit" in sys.argv else 1
files = sorted((root / "content").glob("*/*/*/*.yaml"))
sample = [f for f in files if f.name == "ro-mat-ix-progresii-001.yaml"]
chosen = (sample + [f for f in files if f not in sample])[:limit]
y = YAML(typ="safe"); out = []
for f in chosen:
    d = y.load(f.read_text(encoding="utf-8"))
    keep = ("id", "title", "lang", "grade", "estimated_minutes", "status", "steps")
    out.append({k: d[k] for k in keep if k in d})
(root / "apps/pwa/lessons.json").write_text(json.dumps(out, ensure_ascii=False, default=str, indent=1), encoding="utf-8")
print("lessons:", len(out))

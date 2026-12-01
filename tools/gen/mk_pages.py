#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 AhaOrbis contributors
# SPDX-License-Identifier: MPL-2.0
"""Copy the presentation pages (site/*.html, RO + EN) into docs/ for GitHub Pages
(source: main branch, /docs). Relative links to repository files ("../X") are rewritten to
absolute GitHub URLs, because the repository tree is not part of the published pages.

Usage: mk_pages.py [--repo OWNER/NAME] [--branch main]
"""
import argparse
import pathlib
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parents[2]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", default="chiuta/AhaOrbis")
    ap.add_argument("--branch", default="main")
    a = ap.parse_args()
    base = f"https://github.com/{a.repo}/blob/{a.branch}/"
    out = ROOT / "docs"
    out.mkdir(exist_ok=True)
    (out / ".nojekyll").write_text("")
    for src in sorted((ROOT / "site").glob("*.html")):
        html = src.read_text(encoding="utf-8")
        html = re.sub(r'href="\.\./([^"]*)"', lambda m: f'href="{base}{m.group(1)}"', html)
        (out / src.name).write_text(html, encoding="utf-8")
    for png in (ROOT / "site").glob("og-*.png"):
        (out / png.name).write_bytes(png.read_bytes())
    shutil.rmtree(out / "fonts", ignore_errors=True)
    shutil.copytree(ROOT / "site/fonts", out / "fonts")
    app = out / "app"   # the web app draft, served at <pages>/app/
    app.mkdir(exist_ok=True)
    for f in ["index.html", "app.js", "style.css", "sw.js", "manifest.webmanifest", "icon.svg", "icon.png", "engine.js", "theme.js", "a11y.js", "a11y.css"]:
        (app / f).write_bytes((ROOT / "apps/pwa" / f).read_bytes())
    for d in ("vendor", "fonts"):
        shutil.rmtree(app / d, ignore_errors=True); shutil.copytree(ROOT / "apps/pwa" / d, app / d)
    shutil.rmtree(app / "data", ignore_errors=True)
    shutil.copytree(ROOT / "apps/pwa/data", app / "data")
    print("pages ok:", ", ".join(p.name for p in sorted(out.glob("*.html"))))


if __name__ == "__main__":
    main()

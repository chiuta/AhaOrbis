#!/usr/bin/env python3
# SPDX-License-Identifier: MPL-2.0
# SPDX-FileCopyrightText: 2026 AhaOrbis contributors
"""Rename the project everywhere (ADR 0009 makes a rename cheap on purpose).

    python3 tools/brand/rename.py OldName NewName           # dry run
    python3 tools/brand/rename.py OldName NewName --apply   # write changes

Replaces OldName, oldname and OLDNAME in every text file (skips .git, symlinks and LICENSES/*.txt) and
renames files or folders whose name contains the lowercase form. Afterwards re-run the generators
(tools/gen/*.py: the site's Content-Security-Policy hashes and the schema id change) and the validator.
"""
import os, sys, pathlib

SKIP_DIRS = {".git", "__pycache__", "node_modules"}

def main(argv):
    if len(argv) < 3:
        print(__doc__); return 2
    old, new, apply = argv[1], argv[2], "--apply" in argv
    if not (old.isascii() and new.isascii() and old.isalnum() and new.isalnum()) or old.lower() == new.lower():
        print("names must be different, ASCII and alphanumeric"); return 2
    pairs = [(old, new), (old.lower(), new.lower()), (old.upper(), new.upper())]
    root = pathlib.Path(__file__).resolve().parents[2]
    changed = 0; renamed = []
    for p in sorted(root.rglob("*")):
        if any(part in SKIP_DIRS for part in p.relative_to(root).parts) or p.is_symlink() or not p.is_file():
            continue  # symlinks are skipped: writing through one would change files outside the repository
        if p.parent.name == "LICENSES" and p.suffix == ".txt":
            continue
        try:
            t = p.read_text(encoding="utf-8")
        except (UnicodeDecodeError, OSError):
            continue
        u = t
        for a, b in pairs:
            u = u.replace(a, b)
        if u != t:
            changed += 1
            print(("edit  " if apply else "would edit ") + str(p.relative_to(root)))
            if apply:
                p.write_text(u, encoding="utf-8")
    for p in sorted(root.rglob("*"), key=lambda q: -len(q.parts)):
        if any(part in SKIP_DIRS for part in p.relative_to(root).parts) or p.is_symlink():
            continue
        if old.lower() in p.name:
            tgt = p.with_name(p.name.replace(old.lower(), new.lower()))
            if tgt.exists():
                print(f"SKIP  {p.relative_to(root)}: {tgt.name} already exists (os.rename would overwrite it)")
                continue
            renamed.append((p, tgt))
            print(("move  " if apply else "would move ") + f"{p.relative_to(root)} -> {tgt.name}")
            if apply:
                os.rename(p, tgt)
    print(f"{changed} file(s) with text changes, {len(renamed)} path(s) renamed" + ("" if apply else " (dry run)"))
    return 0

if __name__ == "__main__":
    sys.exit(main(sys.argv))

#!/usr/bin/env python3
# SPDX-License-Identifier: MPL-2.0
# SPDX-FileCopyrightText: 2026 AhaOrbis contributors
"""Fail if any non-merge commit in BASE..HEAD lacks a DCO sign-off (ADR 0007).

    check_dco.py BASE HEAD      # e.g. the pull request's base and head SHAs
    check_dco.py --selftest

A sign-off is a line `Signed-off-by: Name <email>`; its e-mail must equal the commit's author or
committer e-mail, so nobody signs for someone else. Dependency-free on purpose (runs on untrusted PRs).
"""
import re, subprocess, sys, tempfile, os
from pathlib import Path

SIGN = re.compile(r"^Signed-off-by: .+ <([^<>@\s]+@[^<>\s]+)>\s*$", re.M)
SHA = re.compile(r"^[0-9a-f]{7,64}$")


def git(*a, cwd=None):
    return subprocess.run(["git", *a], cwd=cwd, check=True, capture_output=True, text=True).stdout


def check(base, head, cwd=None):
    if not (SHA.match(base) and SHA.match(head)):
        return ["BASE and HEAD must be commit SHAs"]
    problems = []
    for c in git("rev-list", "--no-merges", f"{base}..{head}", cwd=cwd).split():
        body = git("log", "-1", "--format=%B", c, cwd=cwd)
        ae, ce = git("log", "-1", "--format=%ae%n%ce", c, cwd=cwd).split("\n")[:2]
        emails = {m.group(1).lower() for m in SIGN.finditer(body)}
        if not emails:
            problems.append(f"{c[:10]}: no Signed-off-by line (use `git commit -s`)")
        elif not ({ae.lower(), ce.lower()} & emails):
            problems.append(f"{c[:10]}: sign-off e-mail matches neither author nor committer")
    return problems


def selftest():
    with tempfile.TemporaryDirectory() as d:
        env = {**os.environ, "GIT_CONFIG_GLOBAL": "/dev/null", "GIT_CONFIG_SYSTEM": "/dev/null"}
        def g(*a, input=None):
            return subprocess.run(["git", *a], cwd=d, check=True, capture_output=True, text=True, env=env).stdout
        g("init", "-q", "-b", "main"); g("config", "user.name", "Ana"); g("config", "user.email", "ana@example.org")
        Path(d, "f").write_text("0"); g("add", "f"); g("commit", "-q", "-m", "base"); base = g("rev-parse", "HEAD").strip()
        Path(d, "f").write_text("1"); g("commit", "-qa", "-s", "-m", "signed"); 
        ok_head = g("rev-parse", "HEAD").strip()
        Path(d, "f").write_text("2"); g("commit", "-qa", "-m", "unsigned"); bad_head = g("rev-parse", "HEAD").strip()
        Path(d, "f").write_text("3"); g("commit", "-qa", "-m", "forged\n\nSigned-off-by: Eve <eve@example.org>"); forged = g("rev-parse", "HEAD").strip()
        g("checkout", "-q", "-b", "side", base); Path(d, "g").write_text("s"); g("add", "g"); g("commit", "-q", "-m", "side unsigned")
        g("checkout", "-q", "main"); g("merge", "-q", "--no-ff", "side", "-m", "merge side"); merge = g("rev-parse", "HEAD").strip()
        g("config", "user.email", "ANA@Example.org"); Path(d, "f").write_text("4")
        g("commit", "-qa", "-m", "case\n\nSigned-off-by: Ana <ana@example.org>"); upper = g("rev-parse", "HEAD").strip()
        results = [
            ("empty range passes", check(base, base, d) == []),
            ("sign-off e-mail compared case-insensitively", check(merge, upper, d) == []),
            ("merge commits are skipped, their parents are not", len(check(base, merge, d)) == 3),
            ("signed commit passes", check(base, ok_head, d) == []),
            ("unsigned commit fails", len(check(base, bad_head, d)) == 1),
            ("forged sign-off fails", any("neither" in p for p in check(base, forged, d))),
            ("non-SHA input refused", check("main; rm -rf /", "HEAD", d) != []),
        ]
    bad = 0
    for n, ok in results:
        print(f"{'ok  ' if ok else 'FAIL'} {n}"); bad += 0 if ok else 1
    return 1 if bad else 0


if __name__ == "__main__":
    if sys.argv[1:] == ["--selftest"]:
        sys.exit(selftest())
    if len(sys.argv) != 3:
        print(__doc__); sys.exit(2)
    probs = check(sys.argv[1], sys.argv[2])
    for p in probs:
        print("ERROR", p)
    print("DCO OK" if not probs else f"{len(probs)} commit(s) without valid sign-off")
    sys.exit(1 if probs else 0)

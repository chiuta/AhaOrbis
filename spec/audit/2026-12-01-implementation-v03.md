<!--
SPDX-FileCopyrightText: 2026 AhaOrbis contributors
SPDX-License-Identifier: CC-BY-SA-4.0
-->
# v0.3 implementation: what exists, what does not

Clean-room: ideas only from `2026-12-01-global-competitors-ideas.md`; no names, texts, banks or code from other products.

## Implemented (tested in a local headless browser + engine tests)
- Parametric exercises (`gen` blocks; 12 steps in 6 lessons) in practice mode, checked by engine tests and a sympy-based validator.
- Answer-key audit (`tools/validate/audit_keys.py`); it found and fixed one real defect.
- Hint ladder with "show solution" after 3 misses; "second wind" XP for steps solved after a miss.
- Orbit scheduler (stability/difficulty), prerequisite-graph partial credit, earned rest days, deep-step streak, week-vs-best "ghost".
- Search with diacritic folding; placement test per discipline; frontier/known orbit nodes; checkpoint mix.
- Exam simulation (timer, no hints, answer key, per-lesson breakdown); pilot kit (deterministic pre/post, CSV).
- Predict-then-see gate for widgets; free-play shelf (fraction bands, number-line hop, mystery balance, geoboard with Pick check).
- Class pack without server: ECDSA P-256 signed result strings. **Tamper-evident only**: it does not stop a student from cheating inside the app, and a student can mint a new key.
- Anki TSV export, printable worksheet with answer key, reviewer flag export (JSON), calm mode, little-ones mode.

## Not done
Code-step runner (C15), audio for little ones, Kolibri/SCORM export, optional local-model tutor (C10), story panels / wordless lessons (D13/D14).

## Limits of verification
Local Chrome only; no devices (APK/IPA), no screen reader or human accessibility audit; axe not re-run on the new screens. The key audit checks structure and consistency, not mathematical or pedagogical correctness. All lessons remain AI-drafted and unreviewed.

## Addendum (same day)
- Run-the-code step (JavaScript only): `coderun.js` Worker, 2 s limit, network functions removed, first lesson step in `ro-inf-ix-euclid-matinfo-001`. It is not a hard security boundary; Python and block languages are not supported.
- Little-ones mode now reads each step aloud with the device voice (no audio files).
- xAPI export (JSON lines, anonymous actor). Story panels added (`panels` on explain steps; one lesson uses them). SCORM 1.2 export per lesson (end-of-lesson button; choice/numeric/text steps; parametric steps skipped; tested only with a fake API, not a real LMS). Kolibri: no channel builder (needs a Studio account and network; cannot be tested here). The SCORM zip has an index.html at its root, so it may be uploadable to Kolibri Studio as an HTML5 app; this is untested. Not done: wordless puzzles are now supported (`puzzle` on explain steps; 2 lessons use them) but there are few, local-model tutor (needs a looser CSP `connect-src`; left out on purpose).

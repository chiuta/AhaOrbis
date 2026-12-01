# 1. Vision and scope

## 1.1 Problem

Pupils learn best by *doing*: meeting a problem, trying, getting immediate feedback, then seeing the
idea named. Commercial apps do this well for a few subjects, but they are closed, usually paid, and
not aligned with the Romanian curriculum. Open-source platforms (for example Oppia, Open edX,
WeBWorK) provide mechanics but, to our knowledge, not a curriculum-faithful, problem-first course
library in Romanian covering the whole school curriculum. (Re-check this claim before any public
statement about alternatives.)

## 1.2 Goal

**AhaOrbis** is a free, open, offline-capable learning application for all major platforms, plus a
**carefully designed course library** that follows the Romanian national curriculum across **all
disciplines** of pre-university education, from primar to liceu. Mathematics is the pilot because
it exercises the whole pipeline; it is not the limit (spec 11).

## 1.3 Principles

1. **Curriculum-faithful.** Every lesson step traces to the official competențe specifice.
   Coverage is measured, not claimed (spec 02).
2. **Problem first.** Pupils attempt before they are told; explanation follows struggle (spec 03).
3. **Courses are the product.** Software exists to deliver them; content quality gates releases.
4. **Offline-first, trade-free.** Works without network or account; no telemetry, ads, tracking,
   or paid tier (ADR 0001).
5. **Original content.** We reuse pedagogical ideas, never another product's text, art, or branding.
6. **Human-reviewed.** AI may assist drafting; a teacher signs off every released lesson, and every
   numeric or algebraic answer key is derived independently and recomputed by the validator.
7. **Accessible by default.** WCAG 2.2 AA is a release criterion (spec 09).
8. **Maintainable.** Content is data, validated by schema, separate from the engine (ADR 0002).
9. **Neutral and safe.** Sensitive and contested subject matter gets an extended review panel
   (spec 08 §8.8); the app never profiles or scores a child's feelings or beliefs.

## 1.4 Audiences

- **Pupils**, primar to grade XII (first target: clasa a IX-a, the first cohort on the new
  high-school programe in 2026–2027), self-studying or using the app alongside school.
- **Teachers**, who browse lessons and review content.
- **Contributors**, who write, translate, review, or build.

## 1.5 Scope

| In scope | Later | Out of scope |
|---|---|---|
| The discipline registry (spec 11): every discipline of the national curriculum, delivered programme by programme | Hundreds of specialist/vocational programe (`prf`), one on demand each | Replacing the school or textbooks |
| Matematică TC clasa a IX-a as the pilot of the whole pipeline | Teacher dashboard (local/classroom export) | Accounts, social features, leaderboards |
| PWA + desktop + Android + iOS shells | Sync (needs its own ADR and a data-protection assessment) | Paid content, subscriptions, ads |
| Romanian UI and content first | National-minority languages, English, French, others (27 target languages, spec 09 §9.3) | Reproducing past exam papers or textbooks verbatim |
| Evaluation prep aligned to national standards | Bacalaureat / Evaluarea Națională mock exams (original items only) | Diagnosing or assessing a child's mental state |

"Every discipline" means every discipline is *in the registry and has a plan*, not that all are
equally advanced. Status per discipline is in `curriculum/disciplines.yaml`.

## 1.6 Success measures

- **Coverage:** 100% of competențe specifice of a released programme are served by released lessons
  (spec 02 §2.6).
- **Review:** 100% of released lessons teacher-reviewed; extended panel where required; pilot
  "no unexplained confusion" check passed (spec 08).
- **Reach:** installs and runs fully offline on the supported platform matrix (spec 05 §5.8).
- **Accessibility:** zero open WCAG 2.2 AA blockers at release.

## 1.7 Naming and branding

Working name: **AhaOrbis** ("Aha!", the moment of understanding, plus *orbis*, the world: discovering
the world). Repository: `ahaorbis`.

The name is **provisional** and carries a known risk. A review (2026-11-30) found that AHA! is a
registered software mark of another company and that ORBIS is crowded in classes 9 and 42; the name
was changed to Heurion, and on 2026-12-01 the owner reinstated AhaOrbis, accepting that risk (ADR 0009).
Before the first public release the maintainer MUST run (1) a trademark search in TMview, EUIPO and
OSIM for classes 9, 41 and 42 (fuzzy, in Latin, Cyrillic and Greek forms), (2) domain and handle
checks, (3) a native-speaker check in each target language for unwanted meanings. If a check fails,
rename with `tools/brand/rename.py`. The name, logo and visual identity MUST NOT imitate any existing
product and MUST NOT include third-party trademarks. Use of the name by others follows
`TRADEMARKS.md` (the trade-free promise). Tagline (draft): "Discover to understand." / „Descoperă ca să înțelegi."

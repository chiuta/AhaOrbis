<!--
SPDX-FileCopyrightText: 2026 AhaOrbis contributors
SPDX-License-Identifier: CC-BY-SA-4.0
-->
# Bac Mathematics course: production blueprint (2026-12-02)

Decision of the project owner (2026-12-02): the project stays open (MPL-2.0 code, CC BY-SA 4.0 content); the goal moves from breadth to **production-ready depth**, starting with **Mathematics for the Baccalaureate (M_mate-info and M_st-nat)**. Reference for the intended experience: a carefully structured, teacher-verified Bac preparation, but digital and interactive. At the time of writing no human reviewers are available yet; the plan below prepares everything that does not need them.

## 1. What the exam is (so the course mirrors it)

- Three subjects of 30 points each plus 10 points given automatically; 3 hours of work; the final mark is the total divided by ten (official model papers and marking schemes, see Sources).
- Subject I has six short items; Subject II and III are structured problems with parts (a, b, c) of 5 points each (the same sources). In the recent M_mate-info papers Subject II is algebra (composition laws, groups, matrices) and Subject III is analysis (derivatives, integrals).
- The Ministry's "Bac 2030" booklet announces a differentiated Bacalaureat from 2030; the course structure must stay modular so tracks can be re-cut.
- **Copyright rule:** official papers and marking schemes are used only to learn the format and the type of items. We write original items; we do not copy papers, schemes or any publisher's text.

## 2. Scope measured from our registry

Concepts in the school programmes the Bac syllabus draws on (grades IX–XII): **M_mate-info 96** (26 + 20 + 26 + 24), **M_st-nat 81** (27 + 18 + 17 + 19), with large overlap. Existing math content: 69 lessons, of which 12 in grade XII, each 4–6 steps. At the production target below, M_mate-info alone needs roughly 96 units; the first release should therefore be a **vertical slice**, not a thin layer over everything.

## 3. The production unit ("Unitate Bac")

Each unit covers one concept cluster and is the smallest releasable thing. Target 14–20 steps:

1. **Diagnostic (2 steps):** two short items that decide whether the learner skips the introduction.
2. **Discovery (2–3 steps):** wordless puzzle or predict-then-see, then the idea in words.
3. **Worked example with fading (3 steps):** full solution, then a partly hidden one, then a blank one.
4. **Practice ladder (6–8 steps):** three levels (routine, standard, exam-type); every typed step has two hints and named-slip feedback; at least two steps are parametric.
5. **Bac-style item with marking scheme (2 steps):** a part-structured item in the format of Subject I/II/III with points per part; the learner self-checks against our own scheme.
6. **Error log and cards (1–2 steps):** the learner's mistakes become review cards.

Each unit also carries: prerequisite links authored by hand (not the grade heuristic), a time estimate, and the exam subject (I, II or III) and item number it trains.

## 4. Release gates

`tools/validate/gate.py` encodes the structural criteria (G1–G9). A unit is **released** only when G1 (human review) holds and the others pass. Baseline on 2026-12-02:

| Scope | Lessons | G1 reviewed | G2 ≥12 gradable steps | G4 hints | G7 parametric | G8 named-slip feedback |
|---|---|---|---|---|---|---|
| All math | 69 | 0 | 0 | 32 | 5 | 9 |
| Math grade XII | 12 | 0 | 0 | 3 | 0 | 0 |

No existing math lesson passes all gates. The gates are structural: they cannot show that content is right or good. The real gate is G1, a named teacher who solved every item and signed the unit.

## 5. Work plan

1. **Pilot unit (next):** "Primitives and the definite integral", which feeds Subject III in both tracks (M_mate-info D5/D6, M_st-nat D3/D4). Written to the template above, with every answer checked symbolically.
2. **Reviewer kit:** a review checklist, an in-app reviewer mode (exists), a sign-off record in the lesson file, and a printable worksheet with the marking scheme.
3. **Format-faithful mock exams:** three-subject papers assembled from unit items, with a timer and marking-scheme self-assessment (the exam simulation exists; the Bac paper structure does not).
4. **Learner trial:** use the pilot kit with a small group before claiming any effect.
5. **Then widen:** Subject II algebra units, Subject I short-item banks, then grades IX–XI foundations.

## 6. What this plan does not claim

No learning gain is claimed. AI drafts are never "released". The scheduler, placement test and prerequisite graph are unvalidated until real learners use them.

## Sources

- Exam structure: https://hotnews.ro/bacalaureat-2026-modele-de-subiecte-la-matematica-pentru-elevii-de-clasa-a-xii-a-ce-exercitii-pot-primi-la-examen-2276037, https://www.digi24.ro/stiri/actualitate/educatie/subiectele-la-matematica-de-la-bacalaureat-2026-3840309, https://www.euronews.ro/articole/cat-de-grele-au-fost-subiectele-la-matematica-de-la-bac-2024
- Model paper and scheme (format only): https://www.edupedu.ro/wp-content/uploads/2025/05/Model_BAC_MI_aprilie-2025.pdf, https://isjbotosani.ro/wp-content/uploads/2025/11/Matematica-M_mate-info_barem.pdf
- Bac 2030: https://www.edu.ro/sites/default/files/_fi%C8%99iere/Bacalaureat_2030/Booklet_BAC_2030.pdf
- Reference product (only its home-page metadata was readable): https://geniusbac.ro/

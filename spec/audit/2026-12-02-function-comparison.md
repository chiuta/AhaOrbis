<!--
SPDX-FileCopyrightText: 2026 AhaOrbis contributors
SPDX-License-Identifier: CC-BY-SA-4.0
-->
# Function-by-function comparison with competing apps (2026-12-02)

Adversarial and clean-room: this document compares functions and ideas only; it uses no names, texts, question banks or code from the products below.
It updates `2026-12-01-competitor-comparison.md` and `2026-12-01-global-competitors-ideas.md` after the v0.3 work, and it corrects some of our own earlier wording (section 2).

## 1. Method and limits (read first)

- **Our side** was measured in this repository on commit 006d758 (counts below come from the built data files and the YAML, not from memory).
- **Competitor side** comes from vendor pages, app-store listings, press articles and third-party reviews found on 2026-12-01/02. I did not use or test any competitor product. Where I found no evidence the cell is `?`, not `○`. A `○` means the sources or the product's own description make it reasonably clear that the function is absent.
- Symbols: `●` present and mature, `◐` partial or early, `○` absent, `?` not verified.
- **Selection bias.** The rows are the functions that matter for *our* design goals (offline, open, curriculum-based, private). That favours us on openness rows and hides what big products do that we never thought of. I therefore give **no total score**: a single number would flatter us.
- Not compared because I did not research them this round: Desmos, GeoGebra, PhET, IXL, ST Math, DragonBox, Prodigy (see the earlier ideas document for the field).

## 2. Corrections to our own earlier claims

| Earlier claim | What the data says |
|---|---|
| "Every step type has an interaction" (comparison doc) | True of the code, but of 4168 steps **2118 (51%) are multiple choice and 1015 (24%) are explanations**; numeric 508, categorize 297, match 118, reorder 94. Eight of the 15 types are used fewer than ten times. In practice the app is mostly a quiz with explanations. |
| Hint ladder (v0.3 report) | The ladder exists, but only **517 of 3153** gradable steps have any hint written; the ladder is empty for the other 84%. |
| Misconception feedback | Authored `on_wrong` entries exist on **117 of 3153** gradable steps (3.7%). |
| "1014 lessons" as a strength | **All 1014 lessons are marked AI-assisted; none has a reviewer.** Volume of drafts is not volume of usable lessons. |
| Free-play, puzzles, panels, code, predict | Real but tiny: 4 free-play tools, **8** lessons with a wordless puzzle, **1** with comic panels, **1** with a predict gate, **1** code exercise, **6** lessons with parametric steps (12 steps), **7** with rich widgets. |

## 3. The matrix

Columns: AhaOrbis, Brilliant, Duolingo (including its Math course), Khan Academy, Math Academy, Mathigon, SuperȘcoala, Kidibot (Romanian reading and quiz community), Kolibri (offline platform), Anki (spaced-repetition tool).

| Function | AhaOrbis | Brilliant | Duolingo | Khan | MathAcad | Mathigon | SuperȘc. | Kidibot | Kolibri | Anki | Note |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **A. Content and curriculum** | | | | | | | | | | | |
| Romanian national curriculum mapping | ● | ○ | ○ | ○ | ○ | ○ | ● | ○ | ◐ | ○ | AhaOrbis: registry of 908 programmes, 38 disciplines. SuperȘcoala claims programme-based structure. Kolibri only via channels someone builds. |
| Breadth of subjects in one app | ● | ◐ | ◐ | ● | ○ | ○ | ◐ | ◐ | ◐ | ○ | AhaOrbis: 38 disciplines (religion, arts, languages too). Brilliant: STEM only. SuperȘcoala: maths, Romanian, English plus personal-development per its articles. |
| Volume of ready lessons | ● | ◐ | ● | ● | ● | ◐ | ● | ● | ◐ | ○ | AhaOrbis 1014 drafts. SuperȘcoala 'over 12,000' (its press). Volume of unreviewed drafts is not volume of usable lessons. |
| Content reviewed by named experts | ○ | ● | ● | ● | ● | ● | ● | ? | ? | ○ | AhaOrbis: zero reviewed lessons. Brilliant states courses are made by human experts. Others: by their own claims. |
| Exam preparation (Evaluare Națională / Bac) | ◐ | ○ | ○ | ○ | ○ | ○ | ● | ○ | ○ | ○ | AhaOrbis: exam simulation built, but no official-format banks. SuperȘcoala: dedicated sections (app listing). |
| **B. Lesson interaction** | | | | | | | | | | | |
| Interactive step types (not video) | ◐ | ● | ● | ◐ | ◐ | ● | ◐ | ◐ | ◐ | ◐ | AhaOrbis: 15 step types exist but 2118 of 4168 steps are multiple choice and 1015 are explanations; 8 types are used fewer than 10 times. SuperȘcoala is mainly video plus tests and games. |
| Rich manipulatives (sliders, graphs, geoboard…) | ◐ | ● | ○ | ◐ | ○ | ● | ○ | ○ | ○ | ○ | AhaOrbis: 4 free-play tools and 7 lessons with widgets, few overall. Brilliant and Mathigon are far ahead in depth. |
| Wordless puzzle before explanation | ◐ | ? | ○ | ○ | ○ | ? | ○ | ○ | ○ | ○ | AhaOrbis: 8 lessons use `puzzle`. |
| Predict-then-see | ◐ | ? | ○ | ○ | ○ | ? | ○ | ○ | ○ | ○ | AhaOrbis: 1 lesson. |
| Run-the-code step | ◐ | ● | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | AhaOrbis: JS only, 1 exercise. Brilliant teaches Python in its courses (its Premium page). |
| Parametric (endless variants) exercises | ◐ | ? | ? | ? | ? | ? | ○ | ○ | ○ | ○ | AhaOrbis: 12 steps, validated by a symbolic checker. Khan and Math Academy are large banks (their descriptions). |
| Story / comic layer | ◐ | ○ | ● | ○ | ○ | ◐ | ○ | ○ | ○ | ○ | AhaOrbis: panels in 1 lesson plus the buddy's corner. |
| **C. Feedback and hints** | | | | | | | | | | | |
| Per-wrong-answer feedback tied to a misconception | ◐ | ? | ? | ? | ? | ? | ? | ? | ? | ○ | AhaOrbis: authored `on_wrong` exists on 117 of 3153 gradable steps (3.7%); choice options carry feedback. |
| Graded hint ladder with reveal | ◐ | ? | ? | ● | ? | ? | ? | ? | ? | ○ | AhaOrbis: 3 rungs + show solution, but only 517 of 3153 gradable steps have hints written. |
| Answer-key audit before release | ● | ? | ? | ? | ? | ? | ? | ? | ? | ○ | AhaOrbis: structural audit plus symbolic checks; not a proof of correctness. |
| **D. Adaptivity and mastery** | | | | | | | | | | | |
| Placement / diagnostic | ◐ | ? | ? | ● | ● | ○ | ◐ | ○ | ○ | ○ | AhaOrbis: 8-question estimate per discipline. Math Academy: adaptive diagnostic with report (its site). SuperȘcoala: grid tests recommend videos. |
| Prerequisite graph used for next-step choice | ◐ | ◐ | ○ | ● | ● | ○ | ○ | ○ | ○ | ○ | AhaOrbis: graph inferred by heuristic (grade/concept family), not authored. |
| Personalised practice from gaps | ◐ | ● | ? | ● | ● | ○ | ◐ | ○ | ○ | ○ | Brilliant Premium lists 'jump ahead and personalized practice'. |
| Review credit flows through the graph | ◐ | ? | ○ | ? | ● | ○ | ○ | ○ | ○ | ○ | AhaOrbis: partial credit to prerequisites; Math Academy describes the hierarchical method itself. |
| **E. Memory and review** | | | | | | | | | | | |
| Spaced repetition scheduler | ◐ | ? | ? | ? | ● | ○ | ○ | ○ | ○ | ● | AhaOrbis: custom stability/difficulty model, unvalidated on real learners. Anki is the reference and open. |
| Card export to other tools | ● | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ● | AhaOrbis: Anki TSV with attribution. |
| Periodic checkpoint quiz | ◐ | ○ | ○ | ○ | ● | ○ | ○ | ○ | ○ | ○ | AhaOrbis: mix every 120 XP. |
| **F. Motivation** | | | | | | | | | | | |
| Streak with protection | ◐ | ● | ● | ○ | ? | ○ | ○ | ○ | ○ | ○ | AhaOrbis: earned rest days instead of purchasable protection; Duolingo sells freezes. |
| Effort-based XP (not just correct answers) | ◐ | ○ | ◐ | ○ | ● | ○ | ○ | ○ | ○ | ○ | AhaOrbis: second-wind XP, deep-step streak. |
| Self-comparison (week vs best) | ● | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | AhaOrbis only, among those surveyed. |
| Leagues / public rankings | ○ | ◐ | ● | ○ | ◐ | ○ | ○ | ● | ○ | ○ | AhaOrbis deliberately has none for minors. Kidibot has class and school rankings (its pages). |
| Calm / low-stimulus mode | ● | ? | ? | ? | ? | ? | ? | ? | ? | ? | AhaOrbis: toggle. Others: not found in sources read. |
| Little-ones mode with read-aloud | ◐ | ? | ? | ? | ? | ? | ? | ? | ? | ? | AhaOrbis: device TTS, not tested on devices. |
| **G. Social, class and school** | | | | | | | | | | | |
| Teacher dashboard with live data | ○ | ? | ? | ● | ● | ? | ? | ● | ● | ○ | AhaOrbis has none. Khan: progress dashboard and LMS sync (its pages). |
| Class assignment without a server | ◐ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ○ | AhaOrbis: code + signed results file; tamper-evident only. |
| Family / parent view | ◐ | ● | ? | ● | ● | ○ | ○ | ○ | ○ | ○ | AhaOrbis: report by code; Brilliant has parent features and a family plan. |
| LMS / standards export | ◐ | ? | ? | ● | ? | ? | ? | ? | ● | ○ | AhaOrbis: SCORM 1.2 and xAPI, untested in a real LMS. |
| **H. Tutor and AI** | | | | | | | | | | | |
| AI tutor tied to the lesson | ○ | ● | ● | ● | ? | ○ | ○ | ○ | ○ | ○ | Brilliant: Koji (Premium). Khan: Khanmigo. Duolingo: Max tier. Math Academy: not an AI chat tutor in sources read. |
| Works without a server | ● | ○ | ○ | ○ | ○ | ○ | ○ | ○ | ● | ● | AhaOrbis: everything local. |
| **I. Access, openness, privacy** | | | | | | | | | | | |
| Fully offline after install | ● | ○ | ○ | ◐ | ○ | ◐ | ○ | ○ | ● | ● | AhaOrbis: web app via service worker, APK and IPA built; devices untested. |
| No account needed | ● | ○ | ○ | ◐ | ○ | ◐ | ○ | ○ | ● | ● |  |
| Open licence for code | ● | ○ | ○ | ○ | ○ | ● | ○ | ○ | ● | ● | AhaOrbis MPL-2.0; Mathigon MIT per its repo; Kolibri MIT; Anki open. |
| Open licence for content | ● | ○ | ○ | ◐ | ○ | ◐ | ○ | ○ | ◐ | ○ | AhaOrbis CC BY-SA 4.0. |
| Free to use | ● | ◐ | ◐ | ● | ○ | ● | ○ | ● | ● | ● | Brilliant: free tier capped to two concepts/practice per day. SuperȘcoala and Math Academy: subscription. |
| No ads / no tracking | ● | ◐ | ○ | ● | ? | ? | ? | ? | ● | ● | Duolingo: ads on free tier per reviews. |
| **J. Quality and accessibility** | | | | | | | | | | | |
| Independent evidence of learning gains | ○ | ◐ | ? | ● | ◐ | ? | ? | ○ | ? | ● | AhaOrbis: none. Brilliant publishes a self-analysis; Khan cites outcomes on its teacher page; Anki's method has wide research. |
| Accessibility tested by humans / screen reader | ○ | ? | ? | ? | ? | ? | ? | ? | ? | ? | AhaOrbis: axe-core clean on key screens only. |
| Real devices tested | ○ | ● | ● | ● | ● | ● | ● | ● | ● | ● | AhaOrbis: APK/IPA built in CI, not run on devices by us. |

## 4. What the matrix says, function by function

### Where AhaOrbis is genuinely different (and why it matters)
- **Offline, no account, no server, open code and open content** together. Only Kolibri and Anki share most of this, and neither teaches a Romanian curriculum by itself. Brilliant and Duolingo need an account (they save progress to it); SuperȘcoala is a subscription streaming service whose own articles say an internet connection is all you need.
- **No purchasable streak protection, no public leaderboards for minors, a calm mode, week-versus-best comparison.** These are choices against engagement tactics that the surveyed products use (Duolingo sells streak freezes; Kidibot ranks classes and schools).
- **Class assignment and results without a server** (code + signed results). It is tamper-evident only: a student can still cheat inside the app, and can mint a new key.
- **Answer-key audit and a symbolic checker for parametric exercises.** I found no evidence that competitors publish such checks.

### Where we are clearly behind
1. **Trust in the content.** No reviewed lesson; Brilliant states that its courses are made by human experts, SuperȘcoala sells teacher-taught video. A school will not adopt unreviewed AI drafts.
2. **Depth of interaction.** Brilliant and Mathigon build bespoke visual lessons; we have a quiz engine with a few widgets. 51% multiple choice is the weakest point against Brilliant's "learn by doing" positioning.
3. **Feedback coverage.** 16% of steps have hints, 3.7% have misconception feedback. The ladder and the audit cannot help where nothing is written.
4. **Mastery engine without real data.** Math Academy documents a hierarchical review model and an adaptive diagnostic; ours is a heuristic graph plus a custom scheduler never run on real learners. Its critics (shallow understanding, gameable XP) apply to ours too.
5. **Teacher and school features.** No dashboard, no real LMS test, no admin goals. Khan Academy has dashboards, LMS sync and (for US teachers) a free AI assistant by its own announcements.
6. **AI tutor.** None. Brilliant's tutor is a Premium feature and Khan's is in classrooms; ours cannot exist without relaxing the offline/CSP stance or shipping a local model.
7. **Exam preparation.** SuperȘcoala has dedicated National Evaluation and Baccalaureate sections; we have a generic simulator.
8. **Evidence.** None for learning gains; accessibility only by axe-core; APK/IPA never run on a device by us.

### Where the leaders are weaker than their reputation (so we are not copying blindly)
- Streaks and leagues are double-edged: reviewers describe notification pressure and cheating in leagues (Duolingo), and Duolingo itself ran a streak-recovery campaign because losing a streak makes people quit.
- Math Academy's XP has student complaints about negative XP and about shallow understanding (third-party reviews); we deliberately do not use negative XP.
- Brilliant's free tier is capped at two concepts or practice sets per day and tutoring is a Premium feature (its pages); that is the gap an open, offline tool can fill.

## 5. Ranked next steps (value per effort)

1. **Authored content depth over breadth.** Pick one grade and one discipline, have a teacher review it, and give every step a hint and the common wrong answers misconception feedback. Target: one fully reviewed unit beats 1014 drafts.
2. **Replace multiple choice where a better step exists** (numeric entry, reorder, widgets) in the same pilot unit; measure the share of choice steps and cut it below, say, 35%.
3. **Run the scheduler and the placement test on real learners** (pilot kit exists) before claiming adaptivity.
4. **Teacher flow test in a real LMS** (Moodle) for SCORM and xAPI; fix compatibility.
5. **Device and assistive-technology tests** (APK/IPA, TalkBack/VoiceOver) and a human accessibility review.
6. **Exam banks in official format** only from material with a compatible licence.
7. Defer: local-model tutor (needs a policy decision on the CSP), Kolibri channel (needs a Studio account).

## 6. Sources

- Brilliant: https://brilliant.org/premium/, https://brilliant.org/resources/choosing-brilliant/is-brilliant-worth-it/, https://apps.apple.com/us/app/-/id913335252 (listing, regional prices vary)
- Duolingo: https://blog.duolingo.com/duolingo-launches-math-app/, https://blog.duolingo.com/new-subjects/, https://www.marketing-interactive.com/for-its-birthday-duolingo-is-finally-giving-learners-what-they-asked-for, https://www.androidauthority.com/duolingo-changes-i-want-to-see-3671847/, https://www.aixploria.com/?p=24080 (secondary, pricing)
- Math Academy: https://mathacademy.com/how-it-works, https://mathacademy.com/how-our-ai-works, https://notes.andymatuschak.org/Math_Academy, https://pershmail.substack.com/p/math-academy-wants-to-supercharge, https://think.recess.gg/math-curriculum-review-mathacademy
- Khan Academy: https://www.khanacademy.org/teachers, https://blog.khanacademy.org/?p=19625, https://blog.khanacademy.org/?p=15159, https://blog.khanacademy.org/?p=21270
- SuperȘcoala: https://www.edupedu.ro (articles on the platform, sponsored content), https://www.forbes.ro/?p=408042, https://appshunter.io/ios/app/superscoala/id1637597967
- Kidibot: https://kidibot.com/?p=1299, https://www.kidibot.ro/ (listing and ranking pages)
- Earlier rounds (Mathigon, Kolibri, Anki, others): see `2026-12-01-competitor-comparison.md` and `2026-12-01-global-competitors-ideas.md`.
- AhaOrbis counts: `apps/pwa/data/*.json`, `content/ro/**/*.yaml` at commit 006d758.

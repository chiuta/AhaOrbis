# Global competitors and clean-room improvement ideas (2026-12-01)

Follows `2026-12-01-competitor-comparison.md`. Scope here: the wider world field (not only Brilliant and Kidibot) and
what AhaOrbis can learn from it. Everything about competitors comes from public web pages read on 2026-12-01
(sources at the end). Nothing was verified by using the paid products.

## Clean-room rule for this document

Ideas, mechanisms and published research are free to reuse; **expression is not**. For every idea below the
implementation is written from the idea only, with our own names, copy, graphics and data model. We do not copy
product names, mascots, lesson text, exercise banks, algorithm code, UI layouts or branded terms (Koji, Leagues,
Streak Freeze, FIRe, Alcumus, ALEKS Pie, Khanmigo, Polypad and similar). Open-source code (Anki, FSRS, Mathigon, Kolibri)
may be used only after its licence is read and recorded in REUSE metadata; nothing is imported by this document.

## 1. The field (what each one is best at)

| Group | Products | The thing they do best | What it means for us |
|---|---|---|---|
| Guided-interactive STEM | Brilliant, Mathigon, Interactive Primer, Synthesis, Up Learn | Visual, problem-first lessons; Brilliant adds an on-screen tutor and weekly leagues | Our step types are generic; we need more bespoke visual lessons and a hint ladder |
| Mastery and knowledge graph | Math Academy, ALEKS, DreamBox, IXL | Prerequisite graph, diagnostic placement, spaced review that propagates through the graph, effort-based XP | We have a graph in the registry but use it only for ordering |
| Visual game-based math | ST Math, DragonBox, Beast Academy | Wordless visual puzzles, prediction then feedback, comics and characters, hard problems on purpose | We have no wordless puzzle type and no comic layer |
| Adaptive problem banks | Alcumus (AoPS), Prodigy, IXL, Khan Academy | Endless varied practice; Alcumus rewards a right answer on the second try | Our steps are static; one wrong key stays wrong forever |
| Tools and sandboxes | Desmos, GeoGebra, PhET, Polypad | Free-play tools next to lessons; teacher activity builders | We have only lesson-bound widgets, no free sandbox |
| Tutors | Khanmigo, Photomath, Mathway, Wolfram Alpha, Koji | Socratic hints vs full solutions; step-by-step explanations | We have fixed hints; no reaction to what the learner did |
| Code learning | Mimo, Sololearn, Grasshopper, Codecademy, DataCamp | In-app editor and run; Mimo uses hearts and streaks, Sololearn leaderboards | We teach informatics without any run-the-code step |
| Memory tools | Anki (MIT code), FSRS, Quizlet, Memrise, AnkiDroid | Open spaced-repetition scheduler learned from review history; open card format in SQLite | Our Leitner review is the weakest part of the progress layer |
| Habit design | Duolingo (and Duolingo Math) | Streaks with a protection item, quests, leagues, friend streaks | Powerful and double-edged: the literature also records streak-gaming and anxiety |
| Early childhood | Khan Academy Kids, PBS Kids, ABCmouse, ANTON | Free, ad-free, offline library, characters, read-aloud | Our UI is not designed for ages 2–8 |
| Offline and open | Kolibri, Khan Academy downloads, Mathigon iOS app | Open licences and packaged channels for places without internet | Our natural distribution partner, not our rival |
| Romanian | SuperȘcoala, Digitaliada, Livresq, NaradiX, Kidibot | Video lessons by teachers, school adoption, exam prep | See the previous document |

## 2. Facts worth knowing before borrowing

- Math Academy's engine is an ideas package, not a feature: a prerequisite graph, a diagnostic, XP defined as effort
  (about one minute of focus each), a periodic quiz after a fixed amount of XP, and review credit that flows through
  the graph so one advanced review also counts for simpler topics. Published critics say the XP can be gamed and that
  spaced repetition can reinforce shallow understanding.
- Duolingo reports and commentators agree that streak protection reduces churn, and that streaks can also turn into
  empty daily check-ins; "streak maintainers" do easy lessons for points.
- ST Math says explicitly that avatar creation and timers distracted some children, so it removed them.
- Alcumus gives a badge for a right answer on the second try, i.e. it rewards productive struggle.
- Brilliant's Koji is tied to the lesson state and asks guiding questions; Khanmigo-style tools are Socratic and
  some children find that slow at first.
- Anki is open source and has FSRS built in; its card data is an open SQLite format.
- Kolibri is MIT and runs entirely offline once a channel is imported.

## 3. Ideas for AhaOrbis, clean-room, ranked

Each idea: what, why (competitor evidence), how we do it without copying, size (S = days, M = weeks, L = months),
and what it must **not** do.

### A. Make existing content trustworthy and endless

1. **Key audit (S).** A script that re-derives every numeric and expression answer from the step's own data with an
   independent evaluator and fails CI on any mismatch. *Why:* our biggest weakness is unreviewed drafts; the engine
   self-test only proves a key matches itself. *Not:* a claim that content is correct; it only catches arithmetic and
   typing errors.
2. **Parametric exercises (M).** A `template:` step kind whose numbers come from a seeded generator with constraints
   (no zero divisor, whole answers, difficulty bands), plus per-template property tests. *Why:* IXL, Prodigy and
   Alcumus-style banks are the reason adaptive practice is unlimited. *Not:* a copy of any bank; generators are ours
   and written per curriculum code. Also fixes "same exercise again" in review.
3. **Productive-struggle credit (S).** Extra XP and a badge when a step is correct on the second attempt after a
   hint, shown as growth, never as a penalty for the first miss. *Why:* Alcumus idea. Our name, our graphic.

### B. Mastery engine on the graph we already have

4. **Frontier and placement (M).** Short per-discipline placement quiz sets the starting node; "frontier" shows what
   is ready because prerequisites are mastered. *Why:* Math Academy, ALEKS. *Not:* a pie chart, a "frontier" brand,
   or their diagnostic length; ours is 8–12 mixed questions and always skippable.
5. **Graph-aware review (M).** When a learner succeeds on an advanced lesson, partial review credit is given to its
   prerequisite lessons through `prereq` edges, with decay; due-ness is computed from credit. *Why:* fewer reviews for
   the same retention. *Not:* their formulas or the name FIRe; we write our own model, publish it and test it on
   simulated learners before claiming anything.
6. **FSRS scheduler (M).** Replace Leitner with the open FSRS algorithm (check the licence of the reference
   implementation before importing; port from the paper if unclear). *Why:* Anki ships it, with published parameters.
   *Not:* training on user data off-device; any optimiser runs locally.
7. **Checkpoint mix (S).** After every N effort-units a mixed, interleaved quiz of old and new topics. *Why:* Math
   Academy's periodic quiz; interleaving research. Effort-units = active minutes, not points per answer.

### C. Tutor without a server

8. **Hint ladder from misconceptions (M).** Each step already carries `misconceptions` and `on_wrong` ids; build a
   four-rung ladder (nudge, question, partial worked step, full solution after a real attempt) chosen by the wrong
   answer's pattern. *Why:* Koji, Khanmigo, Photomath comparisons: guiding beats giving. *Not:* "answers on demand".
9. **Ask in your own words (S).** Local full-text search with Romanian diacritic folding that routes a typed question
   to the best lesson or step. *Why:* Brilliant's "ask and get routed" feature. Works fully offline; no model.
10. **Optional local-model tutor (L, opt-in).** Use a locally installed model (for example the user's own Colibri
    engine) through a documented local endpoint, strictly optional, with answers checked against the step's key before
    display. *Why:* Koji and Khanmigo show demand. *Not:* a bundled model, a cloud API, or any telemetry.
11. **Predict, act, see (S–M).** A step type that asks for a prediction before a simulation runs, then shows the
    result and compares. *Why:* ST Math's prediction–action–feedback cycle and PhET-style inquiry.

### D. Free play and visual puzzles

12. **Sandbox shelf (M).** Free manipulatives not tied to a lesson: fraction bars, algebra tiles, number line,
    geoboard, graphing playground, balance scale. *Why:* Desmos, GeoGebra, PhET, Polypad. *Not:* Polypad's tile
    designs; ours are our own SVG.
13. **Wordless puzzle lessons (M).** Visual puzzles that teach a concept before any symbol appears, then bridge to the
    notation. *Why:* ST Math, DragonBox. First targets: fractions, equality, area.
14. **Story panels (S–M).** Short comic-style panels (our buddy, our characters) as lesson openers. *Why:* Beast
    Academy shows comics hold young learners. *Not:* their characters or layouts.
15. **Run-the-code step (L).** A sandboxed worker that runs tiny JavaScript or a block language for informatics
    lessons, with step checks on output. *Why:* Mimo, Sololearn, Grasshopper. Must respect the CSP; Python in-browser
    is large, so start with blocks and JS.

### E. Motivation that does not hurt

16. **Rest days and comeback quest (S).** Earn rest days by good weeks (not purchases); after a gap a short quest
    restores momentum instead of a zero. *Why:* Duolingo data on protection and recovery. *Not:* hearts, energy,
    paid protection, loss shaming (Mimo and Duolingo hearts are paywall levers).
17. **Depth-weighted day (S).** A streak day counts only with at least one step at or above the learner's level, so
    easy-farming does not keep it alive. *Why:* the "streak maintainer" finding.
18. **Ghost league (S).** Weekly comparison with your own best week, no server. *Why:* leagues motivate; ours stays
    private. *Not:* rankings of children.
19. **Calm mode (S).** Timers off by default, no avatar shop, reduced motion, optional sound. *Why:* ST Math's own
    finding. Also helps accessibility.
20. **Little-ones mode (M).** Large targets, read-aloud, no reading load, 3–4 step lessons. *Why:* Khan Academy Kids
    sets the bar; we have no audio files yet (TTS only).

### F. Teachers, schools and interoperability (without our own server)

21. **Class pack by file/QR (M).** Teacher exports a signed pack of lessons and a class code; students import and
    export a result file; the teacher merges them locally into a class table. *Why:* Desmos and Kahoot-style classes
    without accounts. Signing fixes the "trust-based codes" weakness for school use.
22. **In-app lesson editor (M).** Edit the YAML visually, validate with the same schema, export a pull-request-ready
    file. *Why:* Desmos Activity Builder, Livresq, Kolibri Studio. Gives teachers a reason to review content.
23. **Export to Kolibri, Anki, SCORM/xAPI (M each).** Lessons as a Kolibri channel; review cards as an Anki deck
    (respecting CC BY-SA attribution); SCORM/xAPI for school LMSs. *Why:* adoption without competing with them.
24. **Printable practice book (S).** A generated PDF per lesson set with exercises and answers. *Why:* Beast Academy
    pairs paper and screen; schools without devices.
25. **Exam-simulation mode (M).** Timed Evaluarea Națională / Bacalaureat style tests with marking scheme and
    section score, using original practice subjects (do not reuse official subjects without checking their licence).
    *Why:* exam preparation is what Romanian families pay SuperȘcoala for.

### G. Evidence and trust

26. **Learning-gain pilot kit (S).** Pre/post test pack and a local, anonymous results sheet a teacher can run in one
    class. *Why:* every competitor cites evidence; we have none.
27. **Reviewer workflow in the app (M).** Reviewer mode flags a step, records a decision and exports a review file;
    unreviewed lessons stay marked. *Why:* weakness number one.

## 4. What we will not copy, on purpose

- Hearts, energy and paid streak protection (Duolingo, Mimo): paywall levers that punish children.
- Public leaderboards and friend graphs for minors (Sololearn, Kidibot): need servers, moderation and consent flows.
- Photo-scan "give the answer" (Photomath, Mathway): our aim is understanding; also needs a camera model.
- Negative XP (reported by Math Academy students as demotivating).
- Any product's names, mascots, exact UI composition, lesson text, exercise banks or algorithm code.

## 5. Suggested order (by value per effort)

1. Key audit (A1) and parametric exercises (A2) — strengthens what we already have.
2. Hint ladder (C8) and ask-in-your-own-words (C9) — a tutor feel with no server.
3. Checkpoint mix, rest days, depth-weighted day, calm mode (B7, E16, E17, E19) — cheap, high feel.
4. FSRS and graph-aware review (B6, B5) — after A1/A2 give us trustworthy items to schedule.
5. Sandbox shelf and predict-act-see (D12, C11) — most visible "wow" per widget.
6. Class pack, editor, Kolibri/Anki export (F21–F23) — only then do schools become possible.

## 6. Limits of this document

- Competitor details come from product pages and third-party roundups, some of which are affiliate or AI-written
  lists; pricing and feature lists disagree between pages.
- Nothing here measures learning outcomes; effects are claimed by the vendors or by commentators.
- Idea sizes are estimates by the author of this document, not commitments.

## Sources

- Brilliant alternatives and features: https://brighterly.com/blog/brilliant-alternatives,
  https://topai.tools/alternatives/brilliant, https://alternativeto.net/software/brilliant-org/,
  https://brilliant.org/help/why-brilliant/, https://brilliant.org/help/features/how-does-koji-work/,
  https://brilliant.org/help/features, https://blog.brilliant.org/a-world-class-tutor-in-every-home/
- Math Academy: https://mathacademy.com/how-it-works, https://mathacademy.com/how-our-ai-works,
  https://mathacademy.com/pedagogy, https://notes.andymatuschak.org/Math_Academy,
  https://pershmail.substack.com/p/math-academy-wants-to-supercharge, https://frankhecker.com/2025/02/14/math-academy-part-7/
- AoPS and Beast Academy: https://artofproblemsolving.com/blog/articles/what-is-alcumus-why-we-called-it-that,
  https://beastacademy.com/, https://beastacademy.com/faq
- ST Math and game-based learning: https://www.educationnext.org/the-case-for-game-based-math-learning/,
  https://rp.stmath.com/pages/research.html
- Duolingo habit design: https://blog.duolingo.com/how-duolingo-streak-builds-habit,
  https://blog.duolingo.com/product-lessons-friend-streak/, https://dev.to/pocket_linguist/why-duolingos-gamification-works-and-when-it-doesnt-1d4,
  https://www.deconstructoroffun.com/blog/2025/4/14/duolingo-how-the-15b-app-uses-gaming-principles-to-supercharge-dau-growth
- Tools: https://www.teachthought.com/pedagogy/teaching-math-online/, https://www.edutopia.org/article/teacher-tested-math-apps
- Code learning: https://mimo.org/blog/mimo-vs-sololearn, https://mimo.org/blog/coding-apps-for-beginners
- Memory tools: https://docs.ankiweb.net/manual/background, https://wikipedia.com/wiki/Anki_(software),
  https://github.com/open-spaced-repetition/awesome-fsrs
- Early childhood and tutors: https://apps.apple.com/app/1378467217, https://www.khanacademy.org/downloads,
  https://www.kidsaitools.com/en/articles/ai-math-tutors-for-kids
- Open and offline: https://learningequality.org/kolibri/, https://github.com/Mathigon/textbooks
- Adaptive platforms: https://www.mheducation.com/prek-12/program/microsites/MKTSP-GAB02M0/browse/math,
  https://gitnux.org/best/educational-math-software/

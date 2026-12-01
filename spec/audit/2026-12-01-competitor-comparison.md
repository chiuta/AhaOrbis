# Competitor comparison, adversarial (2026-12-01)

Scope: Brilliant (brilliant.org), Kidibot (kidibot.com / kidibot.ro), their nearest competitors, and AhaOrbis as of
commit `7f1f131`. Method: assume AhaOrbis's own claims are false and the competitors' strengths are real, and look
for where we lose. Everything about competitors comes from public web pages read on 2026-12-01 (listed at the end);
pricing and free-tier limits are reported differently by different pages and are marked as such. Nothing was
verified by using the competitors' paid products or by talking to their users.

## 1. What we are (facts about AhaOrbis, from this repository)

- 1012 lesson drafts in 38 disciplines, 4155 steps, Romanian-curriculum registry. **All lessons are AI-drafted and
  none is reviewed, piloted or released.** The engine self-test only proves that every step accepts its own key
  (and rejects a wrong one for numeric/choice/reorder); it does not prove that a key is mathematically or
  pedagogically right.
- Open and offline: code MPL-2.0, content CC BY-SA 4.0, DCO, no account, no server, no tracking; web app, APK and IPA
  from the same code.
- Interactivity: every step type has an interaction (tiles, tap-to-pair, bins, drag reorder, number line, live
  formula preview, step-by-step explanations). **Only 7 of the 1012 lessons contain the richer widgets** (sliders,
  graph points, graph line, hotspot); the rest use the generic interactions.
- Progress layer: points, level, streak ring, stars, 11 badges, daily challenge, orbit map, resume, Aha's corner
  (buddy, story, good deeds, own quizzes, parent report), family challenge by codes.
- Not done or not verified: no real audio files (TTS only), no device tests of the APK/IPA, no human or screen-reader
  accessibility audit (axe-core only), no adaptive practice, no AI tutor, no teacher dashboard, no content for
  most widgets.

## 2. The field

| Product | Model | Price / licence | Offline | Romanian curriculum | Interaction style | Social | AI |
|---|---|---|---|---|---|---|---|
| **Brilliant** | Subscription SaaS, 40+ courses, "no videos, everything is interactive" | Free tier with daily limits; Premium reported at about $24.99/month or $149.88/year by aggregators (other pages report $27.99 / $129.48); free Premium for K-12 teachers and qualifying students | No (app, needs account) | No | Visual, guided problem solving | Leagues (weekly XP, 30 learners), parent dashboard | **Koji**, an AI tutor that sees the lesson and sketches on screen |
| **Kidibot** | Free quiz community, accounts, Romania-first (also USA, UK, MD, IT) | Free; supported by publishers and sponsors; run by Asociația StartEvo | Not described | Not curriculum-based: user-written quizzes | Multiple-choice quizzes, bonus points, "solves" counts | Classes, messenger, team battles, rankings (per its own site) | No |
| **SuperȘcoala** | Video streaming for school, grades I–XII | Subscription (reported 69 lei/month or 497 lei/year; earlier 29 lei/month/subject) | No | Yes, structured by the official programme (its own claim) | Video, worksheets, tests, games | No | No |
| **Digitaliada** | Free online learning and testing platform for schools | Free | No | Tests for national evaluation | Teacher-assigned tests | School accounts | No |
| **Livresq** | Authoring platform for interactive lessons (SCORM) | Free and academic subscription | Partly (SCORM) | Used for the national EduLib library | Teacher-made interactive content | – | No |
| **NaradiX** | Online courses to reduce school dropout | Not stated | No | Grades 0–8 | Courses and tests | Teachers, prizes | No |
| **Mathigon** | Interactive textbooks and Polypad | Free; code MIT, media CC BY-SA 4.0; contributors sign a CLA | iOS app works offline | No (20+ languages, Romanian not confirmed) | High-quality interactive textbooks | Teacher classes | No |
| **Kolibri** (Learning Equality) | Offline-first platform for open content channels | MIT | **Yes, core purpose** | Via channels built for local curricula | Videos, documents, exercises | Teacher tools | No |
| **Khan Academy** | Free nonprofit videos and practice | Free, proprietary; offline via Kolibri | Via Kolibri | No | Video plus practice | Classroom assignments | Khanmigo (chatbot) |

## 3. AhaOrbis against Brilliant

Where Brilliant wins, and by how much:

1. **Content quality and breadth.** 40+ professionally built courses with years of tuning against learning data; ours
   are 1012 unreviewed drafts, most of them one lesson per programme entry. A teacher who opens ten of our lessons
   will find mistakes, and nothing in our pipeline can tell them apart from correct lessons.
2. **Interactivity.** Brilliant's lessons are built around bespoke visual components. We have 8 generic widgets and
   7 lessons that use them. Our generic interactions (tiles, pairing, number line on numeric steps) are
   presentation, not insight: dragging a point to the typed answer does not teach what Brilliant's simulations do.
3. **Tutor.** Koji "sees" the interactive components and manipulates them to explain. We have fixed hints written
   by a model and nothing that reacts to what the learner actually did.
4. **Adaptive practice and "jump ahead".** Premium offers personalized practice; we have a fixed order and a
   Leitner review that only repeats cards the learner got right once.
5. **Reach and trust.** 10 million learners and 100,000 five-star reviews against zero users and no pilot.
6. **Parent dashboard and leagues.** Brilliant has a linked-learner dashboard and weekly leagues; our parent report
   is a printable page computed on one device, and we deliberately have no leagues.

Where we win, honestly stated:

1. **Price and access.** Brilliant's free tier is limited by daily lessons (its help page says two keys a day,
   another review says one daily lesson; the pages disagree). Ours has no limit and no account.
2. **Offline and privacy.** No server, no tracking, nothing leaves the device unless the user copies a code.
3. **Romanian curriculum structure.** Brilliant does not follow it; our registry does (908 programmes), even though
   the lessons themselves are unreviewed.
4. **Open licence.** A teacher can fix a lesson and republish it. Brilliant is proprietary.

Risk specific to us: our player was shaped after screenshots of Brilliant's landing page and lesson player. The
code, copy and graphics are ours (original palette, mascot, orbit metaphor), but a hostile reader can still argue
the layout is similar. We should keep diverging deliberately and never reuse Brilliant's names ("Koji", "keys",
"Leagues", course names).

## 4. AhaOrbis against Kidibot

Kidibot's strength is a **community with partners**: user-written quizzes with solve counts, bonus points, publishers
and a science magazine as supporters, classes and team battles, and a Romanian-first audience. A fresh AhaOrbis has
none of this, and a local quiz maker with file export cannot create a network effect.

What we did take as ideas (original implementation): buddy, story mission, good deeds, own quizzes, family goal by
codes. What we deliberately did not: accounts, messenger, rankings, school or town leaderboards. Those are exactly
the features that need a server, moderation and child-safety processes (Kidibot's sign-up asks for a guardian email);
we cannot offer them without breaking our own promise.

Adversarial points:

- Our "good deeds" and "family challenge" are **trust-based**: codes are unsigned, so anyone can type a false result.
  That is acceptable for a family game and wrong for anything a school would grade.
- Kidibot's content is written by thousands of authors (quality varies, as its own listing shows); ours is one
  model's output. Neither is reviewed in the sense a ministry would accept.
- "Quizzes you make" from Kidibot-style communities are social; ours are private. Teachers cannot share a quiz
  except by sending a file.

## 5. AhaOrbis against the Romanian and open-source field

- **SuperȘcoala** is the real incumbent for Romanian school content: thousands of lessons by named teachers, video,
  worksheets with solutions, structured by the official programme, with paying users. We have no video and no named
  teacher. Our price (free) is our only structural advantage there.
- **Digitaliada, Livresq, NaradiX** are institutional and teacher-facing. Livresq in particular is the channel by
  which interactive content reaches schools (SCORM, national EduLib). **We cannot be adopted by a school today**: no
  SCORM or Kolibri export, no teacher accounts, no class roster.
- **Mathigon** is what a serious open interactive textbook looks like: free, MIT code and CC BY-SA media, 20+
  languages, offline mobile app. Its CLA lets its owner relicense contributions; our DCO does not. Mathigon is
  stronger in quality; we are stronger only in curriculum alignment and in the privacy guarantee.
- **Kolibri** already solves "open, offline, MIT" for schools with no internet and has a tool (Studio) to build
  curriculum-aligned channels. Competing with it is pointless; **publishing AhaOrbis lessons as a Kolibri channel**
  would be a distribution path.
- A name check: an AlternativeTo listing shows an "OpenAha" offering "more than 900 lessons in math, physics and
  chemistry". It is a different name, but the overlap with "AhaOrbis" and with "Aha" in the buddy's name should be
  checked in the trademark registers before wider promotion (not done here).

## 6. Ranked weaknesses (what a hostile reviewer would say)

1. **No reviewed content** (all 1012 lessons are drafts). Every other point is secondary: a platform whose lessons
   cannot be trusted has nothing to compete with. *Fix: reviewer pipeline already specified; recruit teachers; mark
   unreviewed lessons clearly in the player (already marked as draft in the UI).*
2. **Interactivity is mostly cosmetic.** 7 of 1012 lessons use real widgets. *Fix: author widget steps per
   discipline, starting with the CS that benefit most (functions, geometry, fractions, physics kinematics).*
3. **No evidence of learning gains.** Competitors cite users, reviews, awards, ministry certification (SuperȘcoala's
   claim). We have a 4155-step self-test. *Fix: pilot with a class, publish the results, whatever they are.*
4. **No tutor and no adaptivity.** *Fix options: a local rule-based tutor that reacts to `on_wrong` patterns and the
   misconception ids already in the format; an optional, user-supplied local model is possible but unproven.*
5. **No device testing, no human accessibility audit.** The accessibility claim is "axe-core clean on two screens".
6. **No distribution path into schools.** *Fix: Kolibri channel export, SCORM or xAPI export, a printable class
   report.*
7. **Trust-based social features** only; any school use needs signed or server-held results.
8. **Streak and points use the device clock**, so they can be changed by the user. Fine for a child's motivation,
   wrong for any external claim.
9. **Name and look risk** (section 3 and the OpenAha note).

## 7. What would change the picture

- A teacher-reviewed course that outperforms SuperȘcoala's lesson on the same topic in a real class.
- Kolibri channel export (open, offline, adoption in schools without us running a server).
- 50 widget lessons in mathematics and physics that a competitor cannot match for free and offline.

## Sources

- Brilliant: https://brilliant.org/llms.txt, https://brilliant.org/help/pricing-and-plans/,
  https://brilliant.org/help/pricing-and-plans/what-s-the-difference-between-free-and-premium/,
  https://brilliant.org/help/features/how-does-koji-work/, https://brilliant.org/help/features,
  https://brilliant.org/help/why-brilliant/, https://www.beginnersinai.org (pricing, secondary),
  https://brighterly.com/blog/brilliant-org-cost (pricing, secondary), https://makeheadway.com/blog/brilliant-review/
- Kidibot: https://kidibot.com/, https://kidibot.com/?p=590, https://www.kidibot.ro/ (listing pages),
  https://www.romanianstartups.com/?p=16428
- SuperȘcoala: https://www.edupedu.ro (several articles on SuperȘcoala), https://www.forbes.ro/?p=408042
- Romanian platforms: https://livresq.com/en/news/list-of-romanian-educational-platforms/,
  https://digital-skills-jobs.europa.eu/en/learning-space/training-catalogue/digital-schools-romania-digitaliada,
  https://www.romania-insider.com/society/romanian-online-learning-platform-naradix
- Open source: https://github.com/Mathigon/textbooks, https://static.mathigon.org/cla.pdf,
  https://sv.mathigon.org/faqs, https://learningequality.org/download/, https://learningequality.org/kolibri/,
  https://www.khanacademy.org/downloads
- Alternatives lists: https://alternativeto.net/software/brilliant-org/, https://alternativeto.net/software/math-builders/

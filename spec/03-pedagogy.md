# 3. Pedagogy

How a lesson teaches. These rules are normative for content review (spec 08).

## 3.1 Design principles

1. **Attempt before explanation.** A lesson opens with a problem the pupil can start without the new
   idea.
2. **One idea per lesson.** 3–20 minutes (target 10–12), one or two concept nodes.
3. **Immediate, specific feedback.** Wrong answers get feedback aimed at the *likely mistake*, not a
   generic "incorrect".
4. **Manipulate, don't just read.** Prefer sliders, drag, plotting, prediction over passive text.
5. **Worked examples fade.** Early steps are heavily scaffolded; later steps remove support.
6. **Spacing and retrieval.** Key steps return as review cards after increasing intervals.
7. **Interleave.** Mixed-practice sessions combine concept nodes the pupil has already completed.
8. **No dark patterns.** No loss-framed streaks, no leaderboards, no variable-reward mechanics.

## 3.2 Lesson template

| Phase | Purpose | Typical steps | Time |
|---|---|---|---|
| `hook` | A concrete problem; pupil tries | 1–2 | 2 min |
| `discover` | Guided exploration of a pattern | 2–3 | 4 min |
| `formalize` | Name the idea, state the rule, short | 1 | 1–2 min |
| `transfer` | Apply in a new context; difficulty rises | 2–3 | 3–4 min |
| `review` | (optional) mixed retrieval of earlier nodes | 1–2 | 1–2 min |

A lesson MUST contain at least a `hook`, a `discover` and a `transfer` step. `formalize` is never
the first step.

## 3.3 Step types and when to use them

Fifteen step types cover every discipline in the registry (spec 11). Choose the type that matches
the *thinking* you want, not the one that is easiest to author.

| Type | Use for | Notes |
|---|---|---|
| `explain` | formalizing, worked example, a short source text | ≤ 80 words per screen where possible; never the opening screen; not graded |
| `numeric` | a single numeric result | tolerance and unit explicit; both `2,5` and `2.5` accepted in `ro` |
| `expression` | algebraic answers | equivalence-checked (spec 05 §5.4) |
| `choice` | diagnosing misconceptions; single or multiple select | every distractor is a *real* error with its own feedback |
| `reorder` | proof sequences, algorithm steps, processes, chronology | exactly one correct order |
| `match` | pairing terms, symbols, causes and effects, translations | one-to-one pairs |
| `categorize` | sorting items into groups (taxa, parts of speech, periods) | every item belongs to exactly one category |
| `fill` | cloze: complete a sentence, formula or text | blanks accept listed variants |
| `text` | a short typed answer (a word or a term) | variants listed; diacritics and case policy explicit |
| `select-text` | mark words or phrases in a passage (grammar, evidence) | tokenised in the lesson, so reading order is accessible |
| `hotspot` | touch a region of an image or map | needs `alt_text` and a text label for every region |
| `manipulate` | explore a parameter with a widget | widget from the registry (spec 05 §5.6); `exploratory: true` if nothing is graded; with an `answer` it counts as graded |
| `plot` | draw or place a graph, curve, points, region | graded against a function or point set |
| `code` | informatică | sandboxed (spec 05 §5.7); tests, some hidden |
| `reflect` | open response: writing, speaking, art, ethics, self-check | **never auto-graded**: the pupil compares with a model response using a rubric |

Auto-grading is for things that have a defensible right answer. Anything else (an essay, a
drawing, an opinion, a spoken sentence) uses `reflect`, so the app never pretends to judge it.

## 3.4 Hints and feedback

- Up to **3 hints**, each more specific than the last. The final hint MUST NOT state the answer.
- After a wrong answer: show targeted feedback if the answer matches a known misconception; else a
  neutral nudge pointing to the relevant hint.
- After the pupil has used all hints and is still wrong (or gives up): show a short worked solution.
- Correct feedback restates *why*, in one or two sentences, and may show an equivalent form.
- Tone: encouraging, plain Romanian, no sarcasm, no praise inflation.

## 3.5 Misconception registry

Each lesson declares its misconceptions (`misconceptions:` block). Every `on_wrong` entry and every
distractor that targets one references it by id. Reviewers check that distractors are plausible
errors, not random numbers. Misconception ids SHOULD be shared across lessons
(e.g. `off-by-one-n`), kept in `content/<lang>/<subject>/misconceptions.yaml` once the library
grows (TBD in ADR).

## 3.6 Difficulty

`difficulty` 1–5 per step: 1 = recall/one step; 3 = two to three steps or a new context;
5 = multi-step modelling. A lesson's steps SHOULD rise in difficulty within `discover` → `transfer`.

## 3.7 Mastery and review

- Each concept node has a mastery state per learner, stored locally (spec 05 §5.5).
- Steps with `review_card: true` enter a spaced-repetition schedule (FSRS family, ADR 0006)
  after the lesson is completed.
- Prerequisites are *recommendations*, not locks: the pupil may open any lesson, and is warned
  (with a link) if prerequisite mastery is low.

## 3.8 Language and notation (Romanian)

Follow the programă and school convention; verify against the programă when in doubt.

- Decimal comma in running text and UI numbers (`2,5`). Inside KaTeX write `2{,}5` so the comma
  does not get math spacing; a decimal point is allowed only in a formula meant for computation (an
  explicit step note says so). The validator warns on a decimal point in Romanian prose.
- Number sets: ℕ, ℤ, ℚ, ℝ.
- Trigonometry: `tg`, `ctg` (not `tan`, `cot`); `\sin`, `\cos`. Logarithms: `\ln`, `\lg`, `\log_a`.
- Logic: ∧, ∨, ¬, ⇒, ⇔, ∀, ∃.
- Intervals: `(a, b)`, `[a, b]`, `[a, b)`.
- Terminology: use the programă's exact terms (e.g. *rația progresiei*, *termenul general*).
- Reading level: aim for the target grade; define a term at first use.
- Other disciplines have their own conventions (chemical formulas, SI units, historical dating,
  citation of sources, notation in music); each discipline's entry in spec 11 lists them.

## 3.9 Pedagogy beyond mathematics

The lesson template (§3.2) and the principles (§3.1) apply to every discipline. What changes is the
*kind of problem* in the hook: a source to interpret (history), a sentence to repair (languages), a
map to read (geography), an experiment to predict (science), a dilemma to weigh (civics). Spec 11
gives per-discipline guidance; reviewers apply it with the checklist in spec 08 §8.3.

## 3.10 Content that is not allowed

- Verbatim text or figures from textbooks, from other learning products, or from past exam papers
  without a clear license.
- Questions whose only "difficulty" is arithmetic drudgery.
- Trick questions that test reading of the wording rather than the concept.

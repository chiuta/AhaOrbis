# 5. Architecture

## 5.1 Overview

```
 curriculum/ (YAML)        content/ (YAML)
        │                       │
        └──── tools/ (validate, pack; coverage planned) ────► content packs (versioned, hashed)
                                                              │ install / update
 ┌────────────────────────────── app (offline) ───────────────▼───────────────┐
 │  UI shell (PWA · Tauri desktop · Tauri mobile)                              │
 │     └─ @…/ui  (screens, lesson player, a11y)                                │
 │          ├─ @…/widgets  (registry: graph, number line, unit circle, …)      │
 │          └─ @…/engine   (lesson runner · mastery · scheduler)               │
 │               ├─ @…/checker  (numeric, expression/CAS, choice)              │
 │               └─ @…/store    (IndexedDB: progress, attempts, cards, prefs)  │
 └─────────────────────────────────────────────────────────────────────────────┘
```

The engine has **no knowledge of any specific course**; courses arrive only as packs (ADR 0002).

## 5.2 Packages

| Package | Responsibility | Depends on |
|---|---|---|
| `schema` | JSON Schemas and generated TypeScript types for curriculum, lesson, pack | – |
| `checker` | answer checking: numeric, expression equivalence, choice; pure functions | schema |
| `engine` | lesson state machine, hint ladder, feedback selection, mastery, scheduler | schema, checker |
| `store` | persistence interface + IndexedDB implementation | schema |
| `widgets` | registry of interactive components with a fixed contract (§5.6) | – |
| `ui` | screens and the lesson player; theming; i18n | engine, store, widgets |
| `apps/*` | thin shells: PWA, desktop, mobile packaging | ui |
| `tools` | CLIs: `validate`, `pack`, `gen`, `ci`, `brand` exist (Python, spec 06 §6.1, reading the JSON Schemas); `coverage`, `translate-check` are planned | schema files only |

Rules: `engine`, `checker`, `schema` MUST NOT import UI or browser APIs (they run in Node for
tests; the Python tools do not import them). Dependencies point downward only.

## 5.3 Lesson runtime

State machine per lesson: `idle → step(n){presenting → answering → feedback} → completed`.
Inputs: step definition, pupil answer, attempt count, hints used. Outputs: verdict, feedback text,
next step, event for the store. The runtime is deterministic given the same inputs (needed for tests
and for reproducible bug reports).

## 5.4 Answer checking

- **Numeric:** compare with tolerance; locale-aware parsing (`2,5` and `2.5` accepted in `ro`).
- **Expression:** parse the pupil's input with a safe parser (no `eval`). Decide equivalence by
  symbolic simplification first, then by sampling: ≥ 20 points per variable drawn from a fixed
  seed, exact rational arithmetic where possible, otherwise relative tolerance 1e-9. A point where
  *both* expressions are undefined is skipped; a point where only one is defined makes them
  **non-equivalent** (so `(x²-1)/(x-1)` is not accepted for `x+1` unless the step says
  `check: equivalent` over a stated domain). ≥ 10 valid points are required. Hard limit 200 ms;
  if undecided the app says "could not check this form" and offers the hint, it never marks the
  answer wrong silently.
- **Choice:** set equality on option ids (`select: single` means exactly one).
- **reorder / match / categorize / select-text / hotspot:** exact set or sequence comparison of ids.
  Partial credit is not computed; feedback names which items are misplaced without revealing the
  rest of the key.
- **fill / text:** normalise (spec 04 §4.4) and compare with the accepted variants; numeric blanks
  compare as numbers. Free text is never sent anywhere.
- **plot:** compare the pupil's function/points/region with the key at sampled points within
  tolerance stated by the step.
- **reflect:** not checked. The pupil self-assesses against the rubric and sees the model response.
- **code:** run in the sandbox (§5.7) against visible and hidden tests.
- Candidate libraries are listed in spec 06; the checker interface is stable regardless of library
  (`check(step, input) → {verdict, matchedWrong?}`).
- **Authoring-time verification** of answer keys uses an independent solver (SymPy) in `tools`.

## 5.5 Persistence and privacy

- Local-first. IndexedDB stores: `progress` (per lesson/step), `attempts`, `mastery` (per concept
  node), `cards` (review schedule), `settings`.
- **No telemetry. No accounts.** Nothing leaves the device unless the pupil exports.
- Export/import: a single JSON file (versioned) so progress can move between devices.
- Optional sync (e.g. end-to-end-encrypted via a user-chosen server or file sync) is **deferred** and
  needs its own ADR and a data-protection assessment before work starts.
- Store schema is versioned with forward migrations; migrations MUST be tested against fixtures.

## 5.6 Widgets

A widget is a self-contained interactive component registered under an id (`graph.function`,
`geometry.cartesian-plane`, `trig.unit-circle`, `map.interactive`, `chem.periodic-table`,
`music.staff`, `timeline.view`, `audio.player`, …). The registry grows discipline by discipline
(candidate widgets per discipline are listed in `curriculum/disciplines.yaml` and spec 11).
Contract:

- **Input:** JSON props from the step (validated against the widget's own schema).
- **Output events:** `valueChanged(value)`, `ready`, `answered(value)`.
- **Accessibility:** keyboard operable, labelled, text alternative describing state, respects
  reduced motion. Drag-and-drop widgets (reorder, match, categorize) MUST offer a keyboard/button
  alternative with the same result.
- **Purity:** no network, no storage, no global side effects.
- Lessons reference widgets by id only; they cannot ship widget code.

## 5.7 Code execution (Informatică, later)

`code` steps run pupil code in a sandbox (Web Worker + restricted runtime, or WASM interpreter),
with time and memory limits and no network/filesystem. Decision deferred to an ADR before the
informatică course starts.

## 5.8 Platform matrix (targets, versions TBD)

| Platform | Delivery |
|---|---|
| Web (any modern browser) | PWA, installable, fully offline after first load + pack install |
| Windows, macOS, Linux | desktop shell (Tauri), same UI |
| Android | mobile shell (Tauri) and PWA; APK via CI, distribution outside proprietary stores as well |
| iOS / iPadOS | mobile shell (Tauri) and PWA |

Minimum OS/browser versions are set when the first shell is built, from usage reality and
accessibility API support.

## 5.9 Performance budgets (targets)

- Cold start to first interactive step: ≤ 2 s on a mid-range 2020 phone.
- App code (excluding packs): ≤ 300 kB gzipped for the PWA entry.
- A lesson pack of 40 lessons: ≤ 5 MB excluding media.
- 60 fps for widget interaction on the reference device; degrade gracefully otherwise.

## 5.10 Security

The full threat model is spec 12. Normative summary:

- Content is data; the only code a lesson can trigger is a registered widget or the sandbox.
- Markdown is rendered with an allowlist; no raw HTML. KaTeX runs with `trust: false`, strict mode
  and a macro/size limit; no `\href`, `\includegraphics` or `\url` from content.
- The app ships a strict Content-Security-Policy (`default-src 'self'`; no `unsafe-eval`, no
  inline script) and loads **nothing** from third-party origins (fonts, scripts, analytics).
- Packs are verified (hashes, then k-of-n Ed25519 signatures) before activation, for local and
  remote sources alike (spec 04 §4.8, ADR 0011). Pack and progress-import files are untrusted: size limits, no path traversal ("zip
  slip"), schema validation before use, decompression-ratio limits (packs are stored uncompressed, ADR 0011).
- The code sandbox has no network, no storage, hard CPU/memory/time limits and is killed on timeout.
- Dependencies pinned by lockfile; automated vulnerability scan in CI; SBOM per release.

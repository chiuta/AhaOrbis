# 9. Quality, accessibility and localization

## 9.1 Test strategy

| Layer | What | Tooling |
|---|---|---|
| Schema / content | all YAML validates; cross-references and keys verified | `tools/validate` |
| Unit | checker, engine state machine, scheduler, store migrations | Vitest |
| Property | expression equivalence on random inputs; parser robustness (fuzz) | Vitest + property library |
| Component / e2e | lesson player, widgets, offline install/update of a pack | Playwright |
| Accessibility | automated + manual checklist (§9.2) | axe-core, screen readers |
| Pilot | real pupils (spec 08 §8.2) | observation sheets |

Bug reports for the runtime MUST be reproducible from (pack version, lesson id, step id, answer
sequence); the runtime's determinism (spec 05 §5.3) makes that possible.

## 9.2 Accessibility (WCAG 2.2 AA is a release criterion)

- Full keyboard operation; visible focus; logical order.
- Screen-reader support: semantic structure, labelled controls, **math exposed as MathML or
  equivalent text**, live-region announcements for feedback, widget state described in text.
- Contrast ≥ AA in light, dark and high-contrast themes; no meaning conveyed by color alone.
- Text resize to 200% without loss; respects OS font and reduced-motion settings; a
  dyslexia-friendly font option.
- Touch targets ≥ 44 px; no time limits on answering; no flashing content; no animation that runs
  longer than 5 s without a way to stop it (WCAG 2.2.2). The presentation pages follow the same rules
  (checked by hand: contrast, keyboard, `lang`, reduced motion).
- Alt text for every informative image; decorative images hidden from assistive tech.
- Every interaction that can be done by dragging (`reorder`, `match`, `categorize`) has a
  keyboard and button alternative; `hotspot` regions have text labels and a list view; audio and
  video have transcripts (and captions); music and chemistry notation expose text equivalents.
- Colour-blind safe palettes in maps, charts and diagrams; patterns/labels in addition to colour.
- Release checklist includes a manual pass with at least one screen reader per desktop and mobile
  platform.

## 9.3 Internationalization

- UI strings externalized (ICU message format); no concatenated sentences.
- Romanian is the source language; English, French and the national-minority languages follow
  (translations are content packs, spec 04 §4.9; UI strings are translation files).
- **Target UI languages (27; Hebrew and Yiddish count as one entry):** Romanian, English, French, Italian, Spanish, Portuguese, German,
  Hungarian, Albanian, Armenian, Bulgarian, Croatian, Czech, Greek, Hebrew/Yiddish, Macedonian,
  Polish, Romani, Lipovan Russian, Ruthenian, Serbian, Slovak, Tatar, Turkish, Ukrainian,
  Esperanto and Latin. Scripts: Latin, Cyrillic, Greek, Armenian, Hebrew. Right-to-left support
  (Hebrew, Yiddish) is a layout requirement from the first UI (logical CSS properties, bidi-safe
  math). Each language needs a native reviewer before it is offered; a language with no reviewer
  stays hidden rather than machine-translated. Plural rules and list formats come from ICU/CLDR;
  where CLDR lacks a locale (some minority varieties) a documented fallback is used and shown
  honestly.
- Locale-aware numbers and dates; `ro` uses the decimal comma, with both separators accepted on
  input.
- Use logical CSS properties so right-to-left languages can be added without rework.
- Romanian diacritics: use the correct comma-below forms (ș, ț), not cedilla forms, in all text and
  in search normalization.
- Typography and notation rules per language live in `spec/03-pedagogy.md` (Romanian) and extension files for
  other languages.

## 9.4 Performance and resilience

- Budgets in spec 05 §5.9 are checked in CI where measurable.
- App MUST work with no network after installation; update checks are best-effort and silent on
  failure.
- Data durability: progress is written after every answered step; crash or kill loses at most the
  current step.

## 9.5 Privacy and children

- No personal data is collected; no analytics SDKs.
- The app does not require an age or a name. Free-text and `reflect` answers never leave the
  device and are excluded from progress exports unless the pupil ticks a box that says so.
- The app never infers or records mood, beliefs, health or other sensitive traits from answers. If sync or classroom features are ever added, a
  data-protection impact assessment (GDPR; children's data) is required first.

## 9.6 Evidence of learning (what we measure without telemetry)

Because the app collects no usage data (ADR 0001), quality evidence comes from: structured pilots
(spec 08 §8.2), per-lesson feedback issues, teacher observations, and optional pupil-initiated
exports (a pupil or teacher may *choose* to share an anonymised attempt log for a lesson). Any
aggregate statistics published are computed only from such voluntary exports.

# AhaOrbis

**Discover to understand.** An open-source, offline-first, trade-free learning app with courses
designed against the **Romanian national curriculum**, across **all school disciplines**.

🇷🇴 [Citește în română → README.ro.md](README.ro.md) · 🌐 [Presentation page](https://chiuta.github.io/AhaOrbis/) · [Pagina de prezentare](https://chiuta.github.io/AhaOrbis/ro.html)

> **Apps (drafts):** [web app](https://chiuta.github.io/AhaOrbis/app/) · [Android APK](https://github.com/chiuta/AhaOrbis/releases/download/draft-latest/AhaOrbis-draft.apk) · [iPhone IPA, unsigned](https://github.com/chiuta/AhaOrbis/releases/download/draft-latest/AhaOrbis-draft.ipa) · [releases](https://github.com/chiuta/AhaOrbis/releases/tag/draft-latest). Built by the manual `mobile-draft` workflow; never run on a device; the IPA is unsigned.
>
> **Status: specification v0.3.** There is no finished app. Drafts only: an offline web app (`apps/pwa`, all lessons, every step type) and Tauri mobile shells (`apps/mobile`), unreviewed and not device-tested. What exists: a full specification (12
> sections, 13 recorded decisions), a curriculum data layer with 908 programmes (651 official, 256 consultation drafts, 1 superseded; 607 of the official programmes and 254 of the consultation drafts were read at text level, the rest at structure level (some copies, notably Religie, were not compared with the Monitorul Oficial); primary, lower and upper
> secondary, minority languages and religions), and 1011 AI-drafted, unreviewed seed lessons, a registry of 39 disciplines, a content
> format with 15 step types, a validator whose negative fixtures (35) must each fail for their declared reason,
> signed and reproducible lesson-pack tooling, decided licences, CI with hash-locked tools, and one
> illustrative draft lesson (`ro-mat-ix-progresii-001`). The name AhaOrbis is **provisional** and not yet cleared (ADR 0009).

## What it is

Pupils learn by doing: a problem first, a try, immediate feedback aimed at the likely mistake, then
the idea gets a name. Think of interactive problem-first learning apps, but free, open, usable
without internet or an account, and **faithful to the official Romanian programe**: every step
points at the *competențe specifice* it serves, and coverage is *measured*, not claimed.

The courses matter more than the app. The software exists to deliver them.

## Principles

- **Curriculum-faithful:** programe are data; a coverage gate says which competențe are served.
- **Problem first:** attempt before explanation; spaced review; feedback per misconception.
- **Offline-first, trade-free:** no accounts, no telemetry, no ads, no paid tier, no tracking.
- **Human-reviewed:** a teacher signs off every released lesson; AI may draft but never releases;
  numeric answer keys are derived independently and recomputed by the validator.
- **Accessible and multilingual:** WCAG 2.2 AA is a release criterion; 27 target languages in five
  scripts (Latin, Cyrillic, Greek, Armenian, Hebrew), starting with Romanian.
- **Safe for children:** extended review for sensitive subjects, no personal data, nothing about a
  child's feelings or beliefs is scored or stored.

## Disciplines

All of the national curriculum is in the registry ([`curriculum/disciplines.yaml`](curriculum/disciplines.yaml),
[spec 11](spec/11-disciplines.md)): Romanian, minority and mother-tongue languages, modern and
classical languages, Mathematics, Computer science, Physics, Chemistry, Biology, Natural sciences,
History, Geography, Social education, Philosophy, Psychology, Logic, Economics and financial
education, Sociology, Religion, Minority history and traditions, Visual arts, Music, Physical
education, Health education, Technology, Entrepreneurship, Personal development and counselling,
and specialist/vocational programe. 38 of the 39 registry disciplines have programme files and draft seed lessons (`ant`, Entrepreneurship education, has none yet); nothing is reviewed, piloted or released.

## Where to start

| You want to… | Read |
|---|---|
| Understand the project | [`spec/01-vision-and-scope.md`](spec/01-vision-and-scope.md) |
| See how the curriculum is modelled | [`spec/02-curriculum.md`](spec/02-curriculum.md), [`curriculum/`](curriculum/) |
| See which disciplines are planned | [`spec/11-disciplines.md`](spec/11-disciplines.md) |
| Write a lesson | [`spec/03-pedagogy.md`](spec/03-pedagogy.md), [`spec/04-content-format.md`](spec/04-content-format.md), [`spec/08-authoring-and-contribution.md`](spec/08-authoring-and-contribution.md) |
| Work on the software | [`spec/05-architecture.md`](spec/05-architecture.md), [`spec/06-technology.md`](spec/06-technology.md), [`spec/07-repo-and-conventions.md`](spec/07-repo-and-conventions.md) |
| Understand the risks | [`spec/12-threat-model.md`](spec/12-threat-model.md), [`spec/audit/`](spec/audit/) |
| Know why something was decided | [`spec/adr/`](spec/adr/) |

## Try the validator

```bash
python3 -m venv .venv && .venv/bin/pip install --require-hashes -r tools/requirements.txt   # Python ≥ 3.13; CI runs on Ubuntu 26.04 (Node ≥ 24 where Node is used)
.venv/bin/python -I tools/validate/validate.py --coverage   # checks everything (about a minute on an idle machine), prints gates R1–R6
.venv/bin/python -I tools/validate/validate.py --selftest   # each broken fixture and each built-in unit case must pass
.venv/bin/python -I tools/pack/pack.py --selftest           # signed-pack attack cases
.venv/bin/python -I tools/ci/check_dco.py --selftest        # sign-off check
.venv/bin/reuse lint                                        # licences
```

## Layout

```
spec/        normative specification, ADRs, audit reports
curriculum/  disciplines.yaml + official programe as data (schemas + YAML)
content/     lessons per language/discipline/grade, schema, test fixtures
engine/      lesson runner, answer checking, scheduler, progress store   (planned)
apps/        PWA draft, mobile shells draft (Tauri 2), desktop planned
tools/       validate, pack (sign/verify), gen, ci, brand (exist); coverage, translate-check (planned)
governance/  reviewer registry, trusted signing keys (empty until real people agree)
site/        presentation pages, English and Romanian (static, self-contained)
```

## Open decisions (honest list)

- **Name clearance** (ADR 0009): a review found AHA! and ORBIS marks in software classes; the owner
  reinstated AhaOrbis on 2026-12-01 and accepted that risk. It is not cleared: TMview/EUIPO/OSIM search,
  handles, domains and native-speaker checks remain.
- **Counsel** should confirm the legal notes (official texts, DCO and GDPR, trademark policy).
- **Seed programă:** verbatim wording of the competențe compared with the original; the approving
  order (OMEC 6.930/2025) confirmed on the Monitorul Oficial front page.
- **Registry names** reconciled with the approved framework plans (OMEC 4350/2025): the seven areas
  match; discipline names and grades are still `verify: true`.
- **People:** reviewers, pilot classes and two signing keys do not exist yet, so no lesson can be
  released. That is deliberate.

See [`spec/audit/`](spec/audit/) for both adversarial reviews.

## Licences (decided, ADR 0007)

Code, tools, schemas and workflows: **MPL-2.0**. Lessons, curriculum data, specification and
documentation: **CC BY-SA 4.0**. Contributions are signed off with the **DCO**; no CLA. The name and
logo follow [`TRADEMARKS.md`](TRADEMARKS.md) (the trade-free promise). Map and texts:
[`LICENSE.md`](LICENSE.md), [`LICENSES/`](LICENSES/), [`REUSE.toml`](REUSE.toml).

## Contributing

Teachers, translators, accessibility reviewers and developers are welcome, code included: see
[`CONTRIBUTING.md`](CONTRIBUTING.md), [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) and
[`SECURITY.md`](SECURITY.md). Content contributions need a subject reviewer; sensitive subjects need
the extended panel (spec 08 §8.8).

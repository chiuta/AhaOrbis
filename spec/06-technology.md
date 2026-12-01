# 6. Technology

Status values: **Chosen** (agreed), **Proposed** (default unless an ADR changes it), **Open**.
"Verify" = check the license/maintenance status again at adoption time; this table does not
substitute for that check.

## 6.1 Core stack

| Area | Choice | Status | Notes / rejected alternatives |
|---|---|---|---|
| Language | TypeScript (strict) | Proposed | one language across engine, tools, UI; types generated from schemas |
| Runtime for tooling/CI | Node.js **≥ 24** (latest LTS/current; never older than 24) | Chosen | project requirement. No Node code exists yet; `content.yml` fails if a `node` older than 24 is on the runner |
| CI OS | Ubuntu **26.04** runners | Chosen | confirm the exact runner label exists on the CI provider before merging the first workflow (a non-existent label leaves jobs queued forever); do not rely on `ubuntu-latest` unless it resolves to 26.04 |
| Package manager | pnpm workspaces | Proposed | npm workspaces acceptable fallback |
| UI framework | Svelte 5 + Vite | Proposed | small bundles, fast on low-end phones. Rejected: React (heavier runtime for same result), Flutter (canvas text/math weakens accessibility and selection), Kotlin Multiplatform (no web parity) |
| Shells | PWA first; Tauri 2 for desktop and mobile | Proposed | Rejected: Electron (size), Capacitor (second web-view wrapper to maintain next to Tauri; reconsider if Tauri mobile proves insufficient) |
| Math rendering | KaTeX with MathML output | Proposed | verify; MathJax is the heavier fallback |
| Interactive graphics | JSXGraph for graphs/geometry; custom SVG for bespoke widgets | Proposed | verify license; function-plot/D3 are alternatives |
| Expression checking | CortexJS Compute Engine (symbolic) with a randomized-sampling check | Proposed | verify; nerdamer is a fallback |
| Authoring-time verification | Python + SymPy in `tools` | Chosen | implemented in `tools/validate`; independent of the runtime checker on purpose |
| Persistence | IndexedDB via a thin wrapper (`idb`) | Proposed | |
| Spaced repetition | FSRS algorithm (open, reference implementations exist) | Proposed | ADR 0006 to confirm parameters and library |
| Schemas | JSON Schema 2020-12; TS types generated | Chosen | |
| Content format | YAML 1.2 (safe) | Chosen | ADR 0005. JS side: the `yaml` package (YAML 1.2); tooling side: `ruamel.yaml`. Never PyYAML/YAML 1.1 (see spec 04 §4.1) |
| Tooling language | Python ≥ 3.13 for `tools/validate` (jsonschema, ruamel.yaml, sympy) | Chosen | the independent solver is SymPy; JS tooling calls it as a subprocess in CI |
| Fonts | self-hosted, open-licensed (SIL OFL) families covering Latin, Cyrillic, Greek, Armenian, Hebrew | Proposed | no CDN fonts; verify coverage per language (spec 09 §9.3) |

## 6.2 Quality tooling

| Area | Choice |
|---|---|
| Lint/format | ESLint + Prettier (or Biome; pick one in the repo bootstrap ADR) |
| Unit tests | Vitest |
| UI / end-to-end | Playwright (web), plus platform smoke tests per shell |
| Accessibility | axe-core in Playwright, manual screen-reader checks per release |
| Content checks | `tools/validate` (includes the release-gate report); a richer `tools/coverage` is planned (spec 07 §7.5) |
| Dependency hygiene | lockfile, Renovate/Dependabot, license checker, SBOM |

## 6.3 Dependency policy

A new runtime dependency requires: license compatible with MPL-2.0 distribution (including App Store distribution), active
maintenance, bundle-size impact stated, and a one-paragraph justification in the pull request.
Dependencies that phone home or bundle tracking MUST NOT be used. No asset, font or script is
loaded from a third-party origin at runtime. CI uses pinned versions of actions and images.

## 6.4 Where Rust fits (optional)

Rust MAY be used for CLI tools or WASM modules where performance or a single static binary matters
(e.g. bulk validation, a future solver). It is not required for v1; the engine stays TypeScript so
it runs identically in the browser and in Node tests.

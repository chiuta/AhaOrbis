# 7. Repository and conventions

## 7.1 Layout

```
/spec          specification (this) + adr/ + audit/
/curriculum    schema/, disciplines.yaml, <cc>/<programme>/programa.yaml
/content       schema/ (+ fixtures/), <lang>/<discipline>/<grade>/<lesson-id>.yaml
/engine        TypeScript packages: schema, checker, engine, store          (pnpm workspace)
/apps          pwa/, desktop/, mobile/ (shells)
/tools         validate, pack, gen, ci, brand (exist); coverage, translate-check, curriculum-diff (planned)
/governance    reviewer registry, trusted signing keys (both empty until real people agree)
/site          presentation pages (static, self-contained, EN + RO)
/LICENSES      license texts (REUSE layout); REUSE.toml maps files to licences (spec 10)
/.github       workflows, issue and PR templates, CODEOWNERS, Dependabot
```

Rules: `content/` and `curriculum/` contain **no code**; `engine/` and `apps/` contain **no course
content** (except test fixtures under `**/fixtures/`).

## 7.2 Branching and review

- Trunk-based: short-lived branches, pull requests into `main`, squash merge.
- `main` is always releasable. CI must be green.
- Code PRs need one approval. Content PRs need one **teacher/subject** approval in addition
  (spec 08). CODEOWNERS routes reviews by path.

## 7.3 Commits and versions

- Conventional Commits (`feat:`, `fix:`, `docs:`, `content:`, `curriculum:`, `chore:`…); scopes by
  area (`content(ro-mat-ix)`).
- Sign-off (DCO) on every commit. (Note: DCO does not let the project relicense later; see spec 10 §10.6 and ADR 0007.)
- App/engine: SemVer, tagged `v1.2.3`. Content packs: independent SemVer, tagged
  `pack/ro-mat-ix@0.3.0`. Curriculum editions: tagged `curriculum/ro-mat-tc-ix@<edition_label>`.

## 7.4 CI (GitHub Actions, Ubuntu 26.04, Node ≥ 24, Python ≥ 3.13)

Today `.github/workflows/content.yml` is the only workflow: one job that installs the hash-locked
tools and runs `validate --coverage`, `validate --selftest`, `pack --selftest`, `check_dco --selftest`,
the generators (then `git diff --exit-code` on generated files), `reuse lint` and, on pull requests,
the DCO sign-off check. The table below is the **target** job set once code exists; only `content`
and the DCO check exist now. (Per-job `--gate` runs belong to release branches.)

**Pull requests are untrusted.** CI jobs that process contributed files run on the plain
`pull_request` event with a read-only token and no secrets; workflows MUST NOT use
`pull_request_target` to check out PR code; third-party actions are pinned by commit SHA.

| Job | Runs |
|---|---|
| `lint` | formatter, linter, type check |
| `unit` | engine/checker/store tests |
| `content` | `tools/validate`, `--selftest`, pack and DCO self-tests, generated-file diff, `reuse lint`, DCO sign-off (exists as `content.yml`) |
| `coverage` | `validate --gate` on release branches: fails if a gate (spec 02 §2.6) is not met |
| `a11y` | axe-core on lesson player and widgets |
| `build` | PWA build; desktop/mobile builds on release branches |
| `audit` | dependency vulnerability + license scan, SBOM |

## 7.5 Tools (`/tools`)

| Tool | Purpose | Status |
|---|---|---|
| `validate` | schema + cross-reference + key verification + reviewer independence + selftest (spec 04 §4.7); `--coverage` prints R1–R6, `--gate` makes failures fatal | **exists**: `tools/validate/validate.py` |
| `coverage` | richer R1–R6 report as Markdown/JSON per programme, with a to-do list of unserved CS | planned (basic gate report exists in `validate`) |
| `pack` | build, co-sign and verify content packs (k-of-n Ed25519) | **exists**: `tools/pack/pack.py` (ADR 0011) |
| `gen` | regenerate committed outputs (lesson schema, site, discipline tables) | **exists**; CI diffs the result |
| `ci` | `check_dco.py` sign-off check | **exists** |
| `brand` | `rename.py`: rename the project in one pass (ADR 0009) | **exists** |
| `translate-check` | detect stale or missing translations | planned |
| `curriculum-diff` | diff two editions of a programme | planned |

## 7.6 Documentation rules

- `spec/` is the single source of truth. READMEs in subfolders link to it rather than duplicate it.
- Every non-trivial decision gets an ADR in `spec/adr/`.
- Public APIs of packages have doc comments; generated reference is not committed.
- A change that alters a schema updates the spec section and bumps the schema version in the same PR.

## 7.7 Definition of done

*Code:* tests added, types and lint clean, docs/ADR updated, no new warnings, a11y checked for UI.
*Content:* passes `validate`, answer keys verified, teacher-reviewed, assets licensed, alt text
present, pilot notes recorded for release.

# tools/

| Tool | Status | Purpose |
|---|---|---|
| `validate/` | **exists** | `validate.py [ROOT] [--coverage] [--gate] [--selftest]`: registry, programmes, lessons, reviewers (schema, cross-references, per-step-type checks, answer-key verification, typography, YAML size/alias limits, media path containment); release gates R1–R6; `--selftest` runs the fixtures (each must fail for its declared `# expect:` reason) plus built-in unit cases for the registry-dependent checks. A full run over the repository takes about two minutes. |
| `pack/` | **exists** | `pack.py keygen|build|cosign|verify|--selftest`: reproducible packs with k-of-n Ed25519 signatures (ADR 0011). |
| `gen/` | **exists** | generators for committed outputs: `mk_lesson_schema.py`, `mk_site.py`, `mk_disciplines_doc.py`. CI regenerates and diffs. (`mk_review_pack.py` is not a committed output, see below.) |
| `ci/` | **exists** | `check_dco.py BASE HEAD` or `--selftest` (sign-off check, untrusted-input safe). |
| `brand/` | **exists** | `rename.py OldName NewName [--apply]`: renames the project in one pass (ADR 0009). |
| `coverage` | planned | richer R1–R6 report per programme (spec 02 §2.6) |
| `translate-check` | planned | find stale or missing translations |
| `curriculum-diff` | planned | diff two editions of a programme |

Setup: `python3 -m venv .venv && .venv/bin/pip install --require-hashes -r tools/requirements.txt`
(Python ≥ 3.13). Change dependencies in `requirements.in`, then `pip-compile --generate-hashes`.
Content and contributions are treated as untrusted input (ADR 0010).

`gen/mk_review_pack.py` builds a teacher-review pack (one Markdown file per discipline, an index and a CSV tracker, with reviewer checklists and an empty comparison table against the approved text) into a directory outside the repository (default: a `ahaorbis-review-pack` folder next to the repository folder); it is not a committed output, so CI does not regenerate or diff it.

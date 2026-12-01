# Third-party components

Nothing is **bundled or shipped** yet. Every dependency or asset added later is listed here with
name, version, licence, where it is used and why (spec 06 §6.3, spec 10 §10.2).

## Development tools (not shipped; hash-locked in `tools/requirements.txt`)

| Component | Licence | Used for |
|---|---|---|
| jsonschema, referencing, attrs | MIT | schema validation |
| ruamel.yaml | MIT | YAML 1.2 safe parsing |
| SymPy, mpmath | BSD-3-Clause | independent derivation of answer keys |
| cryptography, cffi, pycparser | Apache-2.0 OR BSD-3-Clause; MIT; BSD-3-Clause | Ed25519 pack signatures |
| rpds-py | MIT | dependency of `referencing` (schema validation) |
| reuse and its dependencies (click, jinja2, markupsafe, boolean.py, license-expression, python-debian, python-magic, tomlkit) | Apache-2.0, BSD, MIT, GPL-family (python-debian) | licence lint in CI only; not linked into anything we ship |

Licences are as published upstream and noted from memory: re-verify before the first release. The exact versions and hashes are in the lockfile (`tools/requirements.txt`, 20 pinned packages); run `reuse lint` and `pip-licenses`-style audits
before each release.

## Planned runtime and build dependencies (not yet adopted)

Svelte, Vite, KaTeX, Vitest (MIT); Tauri (MIT OR Apache-2.0); Playwright (Apache-2.0); axe-core
(MPL-2.0, test-time); a JSXGraph build under its MIT option (it is dual-licensed with LGPL; choose
MIT and record it); an FSRS implementation (MIT). Licences are as published upstream and from
memory of that publication: re-verify each when it is adopted, and add it above. Fonts must be
open-licensed (SIL OFL) and self-hosted, none yet.

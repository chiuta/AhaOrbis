# Licence / Licență

AhaOrbis uses two licences, by kind of file. The exact map is [`REUSE.toml`](REUSE.toml); full texts
are in [`LICENSES/`](LICENSES/).

- **Code** (tools, engine, apps, schemas, workflows): [Mozilla Public License 2.0](LICENSES/MPL-2.0.txt)
  (`MPL-2.0`).
- **Content** (lessons, curriculum data, specification, documentation, presentation pages):
  [Creative Commons Attribution-ShareAlike 4.0](LICENSES/CC-BY-SA-4.0.txt) (`CC-BY-SA-4.0`).
- **Contributions** are accepted under the same licence as the file they touch, certified with the
  [Developer Certificate of Origin](DCO) (`git commit -s`). There is no CLA and no copyright assignment.
- **Name and logo** are not licensed by either licence: see [`TRADEMARKS.md`](TRADEMARKS.md).

**RO:** codul este sub MPL-2.0, conținutul sub CC BY-SA 4.0; contribuțiile se semnează cu DCO; numele
și sigla sunt reglementate de `TRADEMARKS.md`.

## Which licence covers which file

| Licence | Applies to |
|---|---|
| `MPL-2.0` | source code: `tools/`, `engine/`, `apps/` (including the READMEs inside them), schemas, CI workflows, test fixtures |
| `CC-BY-SA-4.0` | lessons, curriculum data, specification, documentation (top-level and folder READMEs), presentation pages |
| `LicenseRef-DCO-1.1` | the Developer Certificate of Origin that every contribution is signed off under |

The machine-readable map is [`REUSE.toml`](REUSE.toml), checked in CI with `reuse lint`. Decision
record: [ADR 0007](spec/adr/0007-licensing.md). License texts are SPDX list data, unmodified.

Official texts (programe, ministerial orders) are, in our reading, not protected by copyright in
Romania (Law 8/1996, art. 9 lit. b; to be confirmed by counsel, spec 10 §10.3); the project's own structure, wording and concept graph are CC BY-SA 4.0. Third-party
components keep their own licences, listed in [`THIRD_PARTY.md`](THIRD_PARTY.md).

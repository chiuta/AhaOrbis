# Contributing / Cum contribui

Read [`spec/08-authoring-and-contribution.md`](spec/08-authoring-and-contribution.md) first.

- **Content (lessons, translations, reviews):** welcome. CC BY-SA 4.0. Every lesson needs a subject
  reviewer registered in [`governance/reviewers.yaml`](governance/reviewers.yaml); sensitive subjects
  need the extended panel of three (spec 08 §8.8). You cannot review your own lesson.
- **Code (tools, engine, apps):** welcome. MPL-2.0: your changes to a file are licensed as that file.
  New dependencies need a licence check (spec 06 §6.3) and a line in `THIRD_PARTY.md`.
- **Sign off every commit** (`git commit -s`): this certifies the [DCO](DCO). There is no CLA and no
  copyright assignment. CI rejects unsigned commits.
- **Privacy of your sign-off:** a sign-off stores a name and e-mail in the public history for good
  (DCO point d). You may use a stable pseudonym and an e-mail you control; we do not rewrite history
  on request except where the law requires it.
- Conventional Commit messages (`content(ro-mat-ix): add progresii-002`).
- Before opening a pull request, run (see README): `validate.py --coverage`, `validate.py --selftest`,
  `pack.py --selftest`, `check_dco.py --selftest`, `reuse lint`. If you changed a generated file's source, run the generator
  (`tools/gen/`) and commit its output.
- **Media in lessons** must be CC0, CC BY, CC BY-SA or public domain, with source and attribution.
  Never "non-commercial" or "no-derivatives". SVG must be plain static art (no script, no external links). Do not copy text or figures from textbooks, past exam
  papers or other learning products.
- Content is untrusted input for our tooling (ADR 0010): do not rely on YAML tags or code in lessons.
- The name and logo are not covered by the licences: [`TRADEMARKS.md`](TRADEMARKS.md).
- Be kind: [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md). Security issues: [`SECURITY.md`](SECURITY.md).

**RO:** conținutul (lecții, traduceri, recenzii) și codul sunt binevenite. Semnează comiturile
(`git commit -s`, DCO); nu există CLA. Semnătura păstrează public un nume și un e-mail: poți folosi
un pseudonim stabil. Media din lecții: doar CC0, CC BY, CC BY-SA sau domeniu public, cu sursă. Rulează
validatorul și `reuse lint`, nu copia din manuale sau subiecte de examen. Numele și sigla nu sunt
acoperite de licențe: vezi `TRADEMARKS.md`.

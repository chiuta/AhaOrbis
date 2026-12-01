# governance/

- `reviewers.yaml` (+ schema): who may approve lessons; enforced by the validator for `pilot` and
  `released` lessons (spec 08 §8.1, ADR 0013). Empty until real reviewers consent.
- `trusted-keys.json`: public Ed25519 keys allowed to sign lesson packs, with the number of distinct
  signatures required (`threshold`, required, 2 today; `pack.py verify` refuses a file without one, and a
  command-line `--threshold` can only raise it). Empty until the first release; keys are added by pull
  request with a written fingerprint confirmation (ADR 0011). **Private keys never enter the repo.**
- The handles in `.github/CODEOWNERS` are placeholders until real maintainers exist (it also routes `governance/` to the maintainer).

**RO:** registrul recenzenților și cheile publice de semnare. Sunt goale intenționat: nu am inventat
persoane sau chei.

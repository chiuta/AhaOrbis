# Security policy

Please report vulnerabilities **privately**, not in public issues.

- Contact: alexio@trom.tf (subject: `SECURITY AhaOrbis`).
- Include: what you found, how to reproduce it, and which file or version.
- We aim to acknowledge within 7 days and to tell you what we decided within 30 days.

In scope: the validator, the build and release pipeline, the app and its content-pack handling,
and content that could harm pupils. The threat model is in `spec/12-threat-model.md`.
No pupil data is collected by the project, so there is no user database to leak.

## Signing keys and releases

Lesson packs are signed with Ed25519 keys held offline; at least two distinct signatures are required
(ADR 0011). If you suspect a key is compromised, report it here immediately; the key is marked
`revoked` in `governance/trusted-keys.json` and a new pack version is released. No keys exist yet.

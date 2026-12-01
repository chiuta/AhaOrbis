# 10. Licensing and governance

> Licences below are **decided** (ADR 0007). Counsel should confirm the legal notes before the first release.

## 10.1 Licenses

| Artifact | License | Why |
|---|---|---|
| Source code, tools, schemas, workflows, test fixtures | MPL-2.0 | file-level copyleft; explicit patent grant; distributable on iOS (Firefox for iOS precedent) |
| Lessons, curriculum files, spec, docs, presentation pages | CC BY-SA 4.0 | attribution and share-alike for educational material |
| Contributions | inbound = outbound, DCO sign-off | no CLA, no assignment, no relicensing right |
| Name, logo | `TRADEMARKS.md` | carries the trade-free promise (§10.7) |
| Media inside lessons | CC0, CC BY, CC BY-SA, public domain only | keeps lesson packs redistributable under CC BY-SA |

The file-to-licence map is `REUSE.toml`, checked by `reuse lint` in CI. Every lesson carries
`license: CC-BY-SA-4.0`. Code and content are separate works: the app reads lesson packs as data.
Documentation that lives inside a code directory (`tools/README.md`, `engine/README.md`,
`apps/README.md`) follows the code (MPL-2.0); all other READMEs and the specification are CC BY-SA 4.0.
Lessons in languages other than Romanian carry their own SPDX header (the map names `content/ro/**`).

## 10.2 Third-party material

- Keep a `THIRD_PARTY.md` listing every dependency/asset, its license and where it is used.
- Candidate interactive material (e.g. open-licensed simulations) MUST be checked individually:
  license text, attribution requirements, and whether it can be bundled and modified.
- No asset or text from proprietary learning products. Pedagogical *ideas* are free; expression is
  not.

## 10.3 Official documents

Programe and ministerial orders are public documents; we cite them, paraphrase where long, and link
to the official source. Textbook content is never copied.

Legal note (to confirm with counsel): official texts of an administrative nature are generally
excluded from copyright protection under Romanian copyright law (art. 9 of Law 8/1996), which is
why transcribing codes and short competence statements is expected to be fine; the project still
paraphrases and cites rather than republishing whole documents.

## 10.4 Governance

- **Initial model:** maintainer-led. The maintainer owns merges, releases, and the spec.
- **Curriculum steward** owns programme files and the coverage gate.
- **Decisions** that change a MUST, a schema, a dependency or the platform matrix are made through
  ADRs; discussion happens in the pull request; the maintainer decides after a stated comment period
  (default 7 days).
- **Conflicts of interest:** reviewers disclose any commercial relation to a material they propose.
- A code of conduct (`CODE_OF_CONDUCT.md`, adapted in spirit from the Contributor Covenant) and a security policy (private reporting address) are
  required before opening to outside contributors.

## 10.5 Sustainability

Funding, if any, MUST NOT create paid tiers, advertising, or data sale. Acceptable: donations,
grants, institutional sponsorship, with sponsors never controlling content decisions. Sponsors are
listed publicly.

## 10.6 Licensing risks and how they were resolved (ADR 0007)

| # | Risk found | Resolution |
|---|---|---|
| 1 | AGPL blocks the App Store for multi-author code; DCO prevents a later exception | MPL-2.0 for code |
| 2 | CC BY-SA lets schools or publishers adapt lessons commercially | intended; no paid edition is planned; sustainability rules in §10.5 |
| 3 | Lessons can be scraped into AI training sets | neither forbidden nor endorsed; no technical or legal control is claimed |
| 4 | Third-party widgets, maps, fonts | one review each (§10.2); `THIRD_PARTY.md`; fonts must be open-licensed (SIL OFL) and self-hosted; none bundled yet |
| 5 | Media with non-free or incompatible licences inside lessons | schema accepts only CC0, CC BY 3.0/4.0, CC BY-SA 3.0/4.0, public domain, with source and, for BY, attribution |
| 6 | Closed or ad-funded forks keep the code's benefits | allowed by MPL for their own files; they cannot use the name (§10.7) |
| 7 | DCO sign-off stores a real name and e-mail indefinitely (GDPR) | stated in CONTRIBUTING; sign-off may use a stable pseudonym that the contributor controls; history is not rewritten on request except for legal obligation |
| 8 | Name not cleared | spec 01 §1.7, ADR 0009 |

## 10.7 Trade-free promise

Official builds and services that use the name MUST: carry no advertising; not sell, share or
profile user data; need no account to learn; have no paywall or paid tier for lessons; work offline
after installation; keep progress on the device unless the user exports it; mark changed lessons as
unreviewed. The promise is enforced by the trademark policy, not by the licences (an open-source
licence cannot forbid advertising or tracking). Forks stay free to do anything the licences allow,
under another name.

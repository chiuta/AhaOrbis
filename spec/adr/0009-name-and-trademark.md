# 0009. Name and trademark clearance

- **Status:** Accepted (2026-12-01): the owner reinstated **AhaOrbis**, accepting the open risk below
- **Date:** 2026-12-01 (supersedes the 2026-11-30 version, which had chosen Heurion)
- **Deciders:** project owner
- **History:** first version chose AhaOrbis; the second version (2026-11-30) replaced it with Heurion after the adversarial review; this version reinstates AhaOrbis by owner decision

## Context

A name was needed that works for all subjects, in 27 languages and five scripts, and does not
collide with existing products. The first choice was **AhaOrbis**. The second adversarial review
searched public trademark data and found two problems:

1. **AHA!** is a registered mark of Aha! Labs Inc. (Menlo Park, USA) for software and software
   services in Nice classes 9 and 42, with further AHA! marks, among them AHA! ACADEMY. A name that
   starts with "Aha" invites a likelihood-of-confusion claim for educational software.
2. **ORBIS** is used or registered by several unrelated owners in classes 9 and 42 (mapping, content
   management, enterprise software, and others).

On 2026-11-30 the name was therefore changed to Heurion while a rename still cost almost nothing.
Other candidates screened by web search and rejected: **Zetesis** (an education-software vendor
already uses it), **Manthano** (an AI language school uses it), **Heurisko** (reported to be an
existing image-processing product; unverified), **Synesis** (crowded in education software).

## Decision

On 2026-12-01 the project owner decided to use **AhaOrbis** again as the project name, including
the repository (`chiuta/AhaOrbis`), documents, schemas, packages and store identifiers. The review's
findings about AHA! and ORBIS were **not** refuted: this is a conscious acceptance of a known
likelihood-of-confusion risk, not a clearance. TMview, EUIPO and the Romanian register (OSIM) could
not be searched from the build environment.

Conditions before the first public release (spec 01 §1.7), unchanged:

1. TMview/EUIPO/OSIM search in classes 9, 41 and 42, fuzzy, in Latin, Cyrillic and Greek forms,
   with particular attention to AHA! and ORBIS marks.
2. Domain and handle availability; reserve `ahaorbis` where the project will live.
3. Native-speaker meaning check in each target language.
4. `TRADEMARKS.md` stays in force (ADR 0012).

If any condition fails, rename with `python3 tools/brand/rename.py AhaOrbis NewName --apply`, then
rerun the validator and regenerate the site. The tool rewrites text and paths in one pass.

## Consequences

A rename before release is cheap; after release it is not. Do not publish packages, store listings or
domains under the name before the conditions are met. The mobile applications and the website in
this repository are drafts and carry the name only as a working title.

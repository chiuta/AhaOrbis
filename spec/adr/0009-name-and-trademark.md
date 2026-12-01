# 0009. Name and trademark clearance

- **Status:** Accepted (2026-11-30) as a **provisional** name with release conditions
- **Date:** 2026-11-30
- **Deciders:** project owner
- **Supersedes:** the first version of this ADR, which chose AhaOrbis

## Context

A name was needed that works for all subjects, in 27 languages and five scripts, and does not
collide with existing products. The first choice was **AhaOrbis**. The second adversarial review
searched public trademark data and found two problems:

1. **AHA!** is a registered mark of Aha! Labs Inc. (Menlo Park, USA) for software and software
   services in Nice classes 9 and 42, with further AHA! marks, among them AHA! ACADEMY. A name that
   starts with "Aha" invites a likelihood-of-confusion claim for educational software.
2. **ORBIS** is used or registered by several unrelated owners in classes 9 and 42 (mapping, content
   management, enterprise software, and others).

Both halves of the name were therefore risky, so the name was dropped while a rename still costs
almost nothing.

Other candidates were screened by web search and rejected: **Zetesis** (an education-software
vendor already uses it), **Manthano** (an AI language school uses it), **Heurisko** (reported to be an
existing image-processing product; unverified), **Synesis** (crowded in education software). Earlier
rounds had rejected ProbaLumen, MentisLux, AhaLemma (maths-only) and several Nova/Lume/Sapere names.

## Decision

Use **Heurion** (Greek *heuriskō*, "I find", plus the ending of *Orion*). A web search found no
software or education product with that name; the nearest mark seen, HEURITECH (class 9, AI
analytics), differs in sound and meaning. **This is a screen, not clearance.** TMview, EUIPO and the
Romanian register (OSIM) could not be searched from the build environment, and GitHub handles and
domains could not be checked.

Conditions before the first public release (spec 01 §1.7):

1. TMview/EUIPO/OSIM search in classes 9, 41 and 42, fuzzy, in Latin, Cyrillic and Greek forms.
2. Domain and handle availability; reserve `heurion` where the project will live.
3. Native-speaker meaning check in each target language.
4. `TRADEMARKS.md` stays in force (ADR 0012).

If any condition fails, rename with `python3 tools/brand/rename.py Heurion NewName --apply`, then
rerun the validator and regenerate the site. The tool rewrites text and paths in one pass.

## Consequences

A rename before release is cheap; after release it is not. Do not publish packages, store listings or
domains under the name before the conditions are met.

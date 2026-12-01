# 0007. Licensing and contributor terms

- **Status:** Accepted (2026-11-30)
- **Date:** 2026-11-30
- **Deciders:** project owner
- **Supersedes:** the "Proposed" version of this ADR (AGPL-3.0-or-later for code)

## Context

The first draft proposed AGPL-3.0-or-later for code and CC BY-SA 4.0 for content. Review found:

1. Apple's App Store terms are widely held to be incompatible with GPL-family licences when the
   code has several copyright holders, and nobody can add an exception later if contributors only
   sign a DCO. The project needs iOS users served (spec 01).
2. AGPL's network clause protects hosted services, but AhaOrbis is offline-first and has no server,
   so it buys little here.
3. The trade-free aim cannot be enforced by any open-source licence (a licence that forbids
   advertising or tracking is not open source); it can be enforced through the trademark.
4. Permissive-only licences (MIT, Apache-2.0) would let a closed, ad-funded fork keep every
   improvement private.

## Options considered

1. AGPL-3.0-or-later + DCO: strongest copyleft, but blocks the App Store for outside contributions.
2. AGPL + app-store additional permission signed by every contributor: needs lawyer-drafted text and
   friction on every first pull request.
3. AGPL + CLA with relicensing rights: flexible, but concentrates power and conflicts with the
   volunteer, trade-free culture.
4. MIT or Apache-2.0: simplest, no copyleft at all.
5. **MPL-2.0 for code, CC BY-SA 4.0 for content, DCO, trademark policy for the name.**

## Decision

Option 5.

- **Code** (tools, engine, apps, schemas, workflows, test fixtures): **MPL-2.0**. File-level
  copyleft: changes to our files stay open, files of a larger work may stay under other terms, and
  it carries an explicit patent grant. It is GPL-compatible by default and is the licence of Firefox
  for iOS, which ships in the App Store, so the distribution route exists.
- **Content** (lessons, curriculum data, specification, documentation, presentation pages):
  **CC BY-SA 4.0**. Attribution and share-alike keep educational material open.
- **Contributions:** inbound = outbound (a contribution is licensed as the file it changes), certified
  with the **DCO** (`git commit -s`). No CLA, no copyright assignment, no relicensing right for the
  maintainer.
- **Name and logo:** trademark policy (`TRADEMARKS.md`) carries the trade-free promise.
- **Code and content stay separate works.** The app loads lesson packs as data at run time and does
  not incorporate them; MPL-2.0 does not reach lessons and CC BY-SA does not reach code. Spec 05 and
  `TRADEMARKS.md` say so; the app's About screen lists both licences.
- **Media in lessons** must be CC0, CC BY, CC BY-SA or public domain, with source and attribution
  recorded; "non-commercial" and "no-derivatives" licences are rejected by the schema.
- Outside code contributions are open again, subject to DCO and review.

## Consequences

- iOS distribution through the App Store is a normal route, not an exception. (No store has
  certified MPL-2.0 as accepted; this precedent is the reason for the choice, not a guarantee.)
- A third party may build a closed app that uses our MPL files, if it publishes its changes to those
  files. It cannot call itself AhaOrbis unless it keeps the trade-free promise.
- Re-licensing later requires every contributor's consent; do not promise it.
- CI checks REUSE compliance and DCO sign-off (`tools/ci`).
- Counsel should confirm the Romanian-law statements in spec 10 §10.3 before the first release;
  nothing here is legal advice.

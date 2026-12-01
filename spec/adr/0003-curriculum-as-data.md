# 0003. Curriculum as data with measured coverage

- **Status:** Accepted
- **Date:** 2026-11-30
- **Deciders:** project owner

## Context

The project's central promise is following the Romanian national curriculum. A promise that is not
checkable decays as programe change (new high-school programe roll out grade by grade through
2029–2030).

## Decision

Each approved programă edition is transcribed into a validated data file (official competențe and
domains, plus a project-defined concept graph). Lessons tag the competențe they serve. A coverage
tool computes the release gate (spec 02 §2.6). New ministerial editions are new files, never edits
of old ones.

## Consequences

- Maintaining the curriculum files is a first-class task (curriculum steward role).
- Programme changes produce a machine-computed list of lessons to re-review.
- Draft programe can seed files but cannot pass the release gate (spec 02 §2.1).

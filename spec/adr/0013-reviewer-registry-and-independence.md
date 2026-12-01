# 0013. Reviewer registry and independence rules

- **Status:** Accepted (2026-11-30): implemented in `tools/validate`, unit-tested
- **Date:** 2026-11-30
- **Deciders:** project owner

## Context

Spec 08 requires subject review, and an extended panel for sensitive subjects, but the validator
only checked that a reviewer name existed. A lesson could be "released" with a made-up reviewer, the
author as reviewer, or one person listed three times.

## Decision

- `governance/reviewers.yaml` (schema-checked) lists real, consenting reviewers: id, name, disciplines,
  qualification, status, since, declared conflicts. It is empty until people agree.
- A lesson with status `pilot` or `released` must list reviewers by `id`; each must be in the registry,
  active, registered for the programme's discipline, and not an author. Distinct reviewers must meet
  the panel size of the discipline: **standard 1, extended 3**.
- `ai_assisted` lessons follow the same rules; AI is never a reviewer.
- Reviewer ids are public handles; names are listed only with consent.

## Consequences

- No lesson can currently be released: there are no reviewers. This is the honest state.
- A matching name under a different id would pass the id check; the validator also compares names
  case-insensitively with author names. Real independence still depends on people.
- Recruitment, consent and conflict-of-interest handling are human processes (spec 08).

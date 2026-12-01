# 0008. Discipline registry and fifteen step types

- **Status:** Accepted (2026-11-30): implemented and tested in tools/validate
- **Date:** 2026-11-30
- **Deciders:** project owner

## Context

The project grew from "mathematics first" to "all disciplines". The first schema fitted only
`IX.CS.x.y` codes and five step types, and left four types undefined.

## Decision

1. A registry (`curriculum/disciplines.yaml`) lists every discipline with a stable 2–4 letter code,
   levels, status, step profile and review panel.
2. CS ids are `[<grade>.]CS.<n>.<m>`, with the printed code kept as `official_code` (spec 02 §2.8).
3. Fifteen step types: `explain, numeric, expression, choice, reorder, match, categorize, fill,
   text, select-text, hotspot, manipulate, plot, code, reflect`. Open-ended work is `reflect`
   (never auto-graded). Each type has a fixed field set enforced by the validator.
4. Lessons may serve several programmes via `also_serves`; `enrichment` lessons are outside the
   release gates.

## Consequences

- The schema is versioned `ahaorbis/lesson@0.2`; the engine needs a checker for each type (spec 05).
- New types require a schema bump, a checker, an accessibility story and a negative fixture.

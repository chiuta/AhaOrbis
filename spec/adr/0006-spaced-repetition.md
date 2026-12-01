# 0006. Spaced repetition

- **Status:** Proposed
- **Date:** 2026-11-30
- **Deciders:** project owner

## Context

Steps flagged `review_card: true` return later (spec 03 §3.7). We need a scheduler that is open,
runs offline in the browser and in Node tests, and fits the "no dark patterns" rule.

## Options considered

1. FSRS family (open algorithm, reference implementations in several languages).
2. SM-2 style fixed intervals: simpler, less accurate.
3. No scheduler, only mixed practice sessions.

## Decision

Use an FSRS-family scheduler with default parameters. Intervals and difficulty are stored per
(learner, step) locally. No streaks that punish absence, no loss framing, no notifications by
default. Parameter optimisation from the pupil's own history is optional and strictly local.

## Consequences

- A dependency (or ~200 lines of our own code) must be licence- and size-checked (spec 06 §6.3).
- Review cards are the same steps resurfaced; they do not count again for release gate R3.

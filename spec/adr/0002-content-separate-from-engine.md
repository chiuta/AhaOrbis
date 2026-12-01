# 0002. Content separate from engine

- **Status:** Accepted
- **Date:** 2026-11-30
- **Deciders:** project owner

## Context

The courses are the main product and will be written by many people, many of them teachers, not
programmers. The software must stay maintainable as the library grows.

## Decision

Courses live in `content/` and `curriculum/` as validated data. The engine contains no course
knowledge. A lesson cannot ship executable code; it can only reference registered widgets by id.
Courses reach the app only as versioned, hashed content packs.

## Consequences

- Teachers can contribute without a development environment.
- Content and engine release independently (separate version streams, spec 07 §7.3).
- Every new capability a lesson needs (a new interaction) is a *widget* that must be built, reviewed
  and registered in the engine first.

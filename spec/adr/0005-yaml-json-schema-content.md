# 0005. YAML content validated by JSON Schema

- **Status:** Accepted (2026-11-30): implemented and tested in tools/validate
- **Date:** 2026-11-30
- **Deciders:** project owner

## Context

Teachers must be able to author and review lessons; CI must reject malformed or inconsistent
content; diffs must be readable.

## Options considered

1. YAML + JSON Schema: human-friendly, schema tooling and editor support, no code.
2. JSON: stricter and tool-friendly but unpleasant to write (no comments, quoting of math).
3. Markdown with front matter and custom directives: nice prose, harder to validate step structure.
4. A web authoring GUI with a database: friendliest, but needs infrastructure and weakens review by
   diff.

## Decision

Option 1, restricted to **YAML 1.2 safe** (ADR 0010; spec 04 §4.1). A GUI authoring tool MAY be built later on top of the same files (it reads/writes YAML),
never replacing them as source of truth.

## Consequences

- Math strings in YAML need careful quoting; the linter checks common mistakes.
- The schema is part of the public contract and versioned (spec 04, spec 07 §7.6).
- Pack builder converts YAML to a compact JSON form for shipping.

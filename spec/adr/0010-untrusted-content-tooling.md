# 0010. Content and contributions are untrusted input

- **Status:** Accepted (2026-11-30): implemented and tested in tools/validate and CI
- **Date:** 2026-11-30
- **Deciders:** project owner

## Context

Courses are written by many people, many outside the project. YAML 1.1 semantics corrupt data
(`1:20` → 80, `no` → false), and an answer-key checker that evaluates author-supplied expressions
is a code-execution risk in CI and on contributors' machines.

## Decision

All content is parsed as YAML 1.2 safe. Author-supplied expressions are evaluated only through a
restricted grammar (allowlisted names, no attribute access, no `__`, length cap) under a CPU time
limit, and only in tooling, never in the app. CI processes pull requests on the unprivileged
`pull_request` event. Every new check ships with a negative fixture.

## Consequences

Some legitimate mathematics cannot be written in the verification grammar; such steps are checked
by the human reviewer and listed in the validator's warnings. The grammar can be extended by
changing `ALLOWED_NAMES` with a fixture and an ADR note.

# Specification

Version **0.3 (draft)**, 2026-11-30. Project working name: **AhaOrbis**.

## Reading conventions

- **MUST / MUST NOT / SHOULD / MAY** are used as in RFC 2119.
- Items marked **TBD** are open decisions; each should be closed by an ADR in [`adr/`](adr/).
- The spec is written in English. Course content is written in the language of the course
  (Romanian first).
- Anything in `spec/` that conflicts with code or content is a bug in one of them: open an issue.

## Sections

1. [Vision and scope](01-vision-and-scope.md)
2. [Curriculum](02-curriculum.md)
3. [Pedagogy](03-pedagogy.md)
4. [Content format](04-content-format.md)
5. [Architecture](05-architecture.md)
6. [Technology](06-technology.md)
7. [Repository and conventions](07-repo-and-conventions.md)
8. [Authoring and contribution](08-authoring-and-contribution.md)
9. [Quality, accessibility and localization](09-quality-accessibility-i18n.md)
10. [Licensing and governance](10-licensing-and-governance.md)
11. [Disciplines](11-disciplines.md)
12. [Threat model](12-threat-model.md)

Also: [`adr/`](adr/) decisions (0001–0013), [`audit/`](audit/) review reports (two adversarial
reviews so far).

Decisions at a glance: 0001 offline-first, trade-free · 0002 content separate from engine · 0003
curriculum as data · 0004 web core with thin shells (proposed, needs a prototype) · 0005 YAML 1.2 +
JSON Schema · 0006 spaced repetition (proposed) · 0007 licensing (MPL-2.0 + CC BY-SA 4.0 + DCO) ·
0008 discipline registry and step types · 0009 name and trademark (provisional) · 0010 untrusted
content tooling · 0011 signed reproducible packs · 0012 trade-free promise via trademark · 0013
reviewer registry and independence.

## Changing the spec

- Editorial fixes: ordinary pull request.
- Anything that changes a MUST, a schema, a dependency or a platform target: write an ADR
  (copy [`adr/0000-template.md`](adr/0000-template.md)) in the same pull request.
- ADR statuses: `Proposed` → `Accepted` → (`Superseded by NNNN`). Accepted ADRs are never edited
  except for typos; supersede them instead.

## Glossary

| Term | Meaning |
|---|---|
| Programă | Official curriculum document for a subject and grades (Romanian MEC/CNCE). |
| CG / CS | Competență generală / competență specifică, as numbered in the programă. |
| Domeniu | Content domain listed in the programă (e.g. "Progresii"). |
| Concept node | Atomic teachable unit in this project's concept graph; serves one or more CS. |
| Lesson | A 3–20 minute sequence of steps teaching one or two concept nodes. |
| Discipline | A school subject in the registry, with a 2–4 letter code (spec 11). |
| Programme | One edition of one programă for one discipline variant (e.g. `ro-mat-tc-ix`). |
| Step | One screen: an explanation or an interactive question. |
| Content pack | Versioned, installable bundle of lessons for one language/subject/grade range. |
| Edition | A specific approved version of a programă (identified by its ministerial order). |

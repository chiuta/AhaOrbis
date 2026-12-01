# Adversarial review, 2026-11-30

> **Update (round 2):** findings 2 (approving order) and 15 (licensing) are resolved; see [`2026-11-30-adversarial-review-2.md`](2026-11-30-adversarial-review-2.md). The project name in this text was rewritten from AhaOrbis to Heurion on 2026-11-30 and back to AhaOrbis on 2026-12-01 by the rename tool.

**Method.** Read every file of the v0.1 repository as a hostile reviewer would: look for
contradictions between sections, rules that cannot be implemented, claims without evidence,
inputs an attacker could use, and places where the project's own promises would quietly fail.
Then run the repository's checks, attack them with crafted inputs, and compare the seed with the
official sources. Severity: **High** = would break the product or its promises; **Medium** = wrong
or risky, fixable; **Low** = clarity.

Status: **Fixed** (in this commit set), **Open** (needs a human decision or outside information).

| # | Sev. | Finding | Resolution | Status |
|---|---|---|---|---|
| 1 | High | The seed programme was marked `draft-consultation`, but the final Matematică IX–X programă had been published in Monitorul Oficial (Partea I, nr. 4 bis, 8.I.2026, anexa 3). Release rule R6 could never have passed against a stale draft. | Seed re-checked against the published text (CG, CS codes, domain order, 2 h/week all match); status `official`, `verified: structure`; five CS texts reworded to follow the official wording more closely | Fixed |
| 2 | High | The ministerial order that approves the programă is not printed in the annex we could read; the review could not confirm it. | `order: null` kept deliberately so R6 keeps failing until confirmed; note in the file and in spec 02 §2.1 | **Open** |
| 3 | High | CS ids were hard-coded to `^[IVX]+\.CS\.n\.m$` in both schemas: no other discipline's competențe fit, so "all disciplines" was impossible. | Generalised id `[<grade>.]CS.<n>.<m>`, `official_code` field, ADR 0008 | Fixed |
| 4 | High | YAML parsed with a YAML 1.1 library turns `1:20` into 80, `no` into false and `012` into 10, silently corrupting ratios, times and English answers; the seed validator used exactly such a parser. | YAML 1.2 safe parsing mandated (spec 04 §4.1, ADR 0010); validator uses `ruamel.yaml`; the fixture contains `1:20` and `no` and passes only under 1.2 | Fixed |
| 5 | High | Answer-key verification via `sympify` on contributed text is arbitrary code execution in CI. | Restricted grammar (allowlisted names, no attribute access/`__`, length cap) plus a CPU time limit; an injection fixture proves rejection; CI rules for untrusted PRs (spec 07 §7.4, spec 12) | Fixed |
| 6 | High | Spec 04 §4.7 claimed the tool "recomputes each key from the step's own data": impossible for word problems; the claim would have hidden unverified keys. | Replaced by an explicit independent `verify.sympy` derivation per numeric/expression step (warning on draft, error on pilot/released); other types checked structurally and by the reviewer | Fixed |
| 7 | Medium | Step types `reorder`, `manipulate`, `plot`, `code` were in the schema enum but undefined, so lessons using them would validate with no constraints, contradicting spec 04 ("MUST NOT use"). | All 15 types now have required fields, answer shapes and a per-type field whitelist | Fixed |
| 8 | Medium | Spec 02 §2.7 says one lesson may serve several programmes; the schema allowed one `programme` string. | `also_serves[{programme, serves[]}]`, validated against the other programme's CS | Fixed |
| 9 | Medium | Spec 02 §2.7 mentions lessons "tagged `enrichment`", but no such field existed. | `enrichment` boolean, excluded from release gates | Fixed |
| 10 | Medium | Rule R4 (every content item maps to a concept node) had no data to check. Implementing it exposed a real gap: *funcții obținute prin înmulțire și împărțire* (D4.2) had no concept node. | `covers` on concept nodes; new node `fn.operatii`; R4 is a hard validator error | Fixed |
| 11 | Medium | "Released lessons MUST have a reviewer" existed only in prose. | Schema `if/then`: `pilot` and `released` need ≥ 1 reviewer; `verify` becomes mandatory at the same point | Fixed |
| 12 | Medium | Nothing checked that a lesson's grade, id prefix, concepts or discipline matched its programme; nothing checked file name vs id or directory language vs `lang`. | Validator checks added | Fixed |
| 13 | Medium | Schema `$id`s pointed to `example.org`; no schema version travelled with the data, although spec 07 requires bumping it. | `urn:ahaorbis:schema:*` ids and a required `schema:` field in every file | Fixed |
| 14 | Medium | Expression checking said "reject on domain errors", which would reject correct answers or accept wrong ones depending on sampling. | Explicit rule: skip points where both are undefined, non-equivalent if only one is; sample count, tolerance, time limit and a "could not check" outcome (spec 05 §5.4) | Fixed |
| 15 | Medium | Licensing: AGPL plus DCO (no relicensing right) conflicts with the iOS target because of App Store terms; the spec did not notice. | Documented in spec 10 §10.6 and ADR 0007; outside code contributions are blocked until the maintainer decides | **Open** |
| 16 | Medium | Scope, glossary and delivery order spoke only of mathematics. | Discipline registry (30 entries), spec 11, scope table, delivery order | Fixed |
| 17 | Medium | Nothing addressed sensitive subjects (history, civics, religion, health, minorities) or children's safety in content. | Extended review panel (spec 08 §8.8), child-safety rules (§8.9), privacy rules for `reflect` and exports (spec 09 §9.5) | Fixed |
| 18 | Medium | Pack integrity relied on a digest only, which detects corruption but not a malicious mirror. | Signature required before any remote fetch; import limits (spec 04 §4.8, spec 05 §5.10, spec 12) | Fixed (design); signature scheme **Open** |
| 19 | Medium | No governance files, although spec 10 says they are required before outside contributors. | Code of conduct, security policy, CODEOWNERS, issue/PR templates, `THIRD_PARTY.md`, `.gitignore`, `.editorconfig`, CI workflow | Fixed |
| 20 | Medium | The seed lesson listed `progresii.aritmetice-suma` as a taught concept, but the sum formula appears only in feedback text (no formalising step). | Concept list reduced to the term node; the sum stays as a teaser; a later lesson owns the sum node | Fixed |
| 21 | Low | R3 ("≥ 3 steps across ≥ 2 lessons or review cards") was ambiguous. | Defined: graded steps in released lessons, from ≥ 2 lessons; review cards do not count twice | Fixed |
| 22 | Low | Spec 01 stated that no open-source platform offers a Romanian curriculum-faithful library as fact. | Hedged ("to our knowledge") with a re-check note | Fixed |
| 23 | Low | The CI runner label `ubuntu-26.04` was assumed to exist; a missing label leaves jobs queued forever. | Warning in spec 06 and in the workflow comment; the workflow targets `ubuntu-26.04` as the project requires | **Open** (confirm label) |
| 24 | Low | Tooling is Python (SymPy) while the engine is TypeScript; the split was implicit. | Made explicit in spec 06 | Fixed |
| 25 | Info | The registry's discipline names and grade ranges come from public descriptions, not from the approved plans. | `verify: true` on every entry; reconciliation is step 2 of spec 11 §11.5 | **Open** |
| 26 | Info | The name AhaOrbis has had only web searches, no trademark-register search and no native-speaker check. | ADR 0009 lists the checks | **Open** |
| 27 | Info | The only lesson is an AI-assisted draft with no reviewer or pilot. | Marked `draft`; not releasable | **Open** |

## What the checks now guarantee

- 30 competențe specifice, all served; 5 domains and all 14 of their content items covered; the
  concept graph is acyclic (R1, R4, R5 pass).
- The seed lesson's four numeric/algebraic answer keys are recomputed independently.
- 17 deliberately broken lessons all fail, each for its intended reason; the valid fixture with all
  15 step types passes.

## What they do not guarantee

That the programme transcription is verbatim, that lessons are good pedagogy, that distractors are
realistic, that text is accessible to a screen reader, or that the licences are settled. Those need
people (spec 08) and the open items above.

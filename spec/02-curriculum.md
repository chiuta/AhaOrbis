# 2. Curriculum

The curriculum layer turns the official programă into data the rest of the system can check against.

## 2.1 Sources and precedence

1. The **official programă** published by the Ministerul Educației și Cercetării / CNCE and
   approved by ministerial order (Monitorul Oficial) is authoritative.
2. Draft or consultation versions MAY seed the data but the file MUST say so
   (`programme.status: draft-consultation`). A project-written scaffold with no official source is
   `programme.status: outline` with `verified: none`. Neither MUST pass the release gate until it is
   replaced by, and verified against, the final text.
3. Approved textbooks are *not* a source of content. They are consulted only to understand
   conventions; nothing is copied.

The current seed (`curriculum/ro/mat-tc-ix/programa.yaml`) started from the 2025 consultation draft
and was re-checked on 2026-11-30 against the programă as published in Monitorul Oficial, Partea I,
nr. 4 bis / 8.I.2026 (anexa nr. 3), via a mirror of that issue: CG, CS codes, domain order and the
2 h/week allocation match. It is therefore `status: official`, `verified: structure`. Still open:
a verbatim comparison of CS wording with the CNCE/MO original (`verified: text`); the text in the
file is a paraphrase. The approving order is recorded as OMEC nr. 6.930/2025 of 19.12.2025 (number
from the Ministry's press release edu.ro/press_rel_02_2026, date from press_rel_218_2025); it is not
printed in the annex we read, so confirm it on the Monitorul Oficial front page. Rule R6 passes.

## 2.2 Rollout facts the roadmap depends on

- The framework plans for liceu were approved by OMEC nr. 4350/2025 (with adaptations for bilingual,
  intensive-language, minority-language and other classes in later orders).
- Clasa a IX-a moves to the new high-school programe in 2026–2027; clasa a X-a in 2027–2028,
  XI in 2028–2029, XII in 2029–2030 (progressive application, so two curricula coexist during
  the transition).
- The ministry has approved the high-school programe in several batches (e.g. 87 programe in an
  order of 2025, 91 in OMEC 3224/2026, and 320 more in OMEC 3716/2026, published in Monitorul Oficial
  on 14 May 2026). Programe are valid for 8 years from the start year of each grade (OMEC 3716/2026,
  art. 4).
- Gimnaziu (V–VIII) is assessed against the national evaluation standards, applied from 2026–2027.

These facts come from ministry announcements and press coverage (checked 2026-11-30) and MUST be
rechecked against the Monitorul Oficial before each planning cycle. Order numbers here are
orientation only; the authoritative reference is the `source` block of each programme file.

## 2.3 Data model

```
Programme (one edition of one programă)
 ├─ Competențe generale (CG.n)
 │   └─ Competențe specifice (<grade>.CS.n.m)
 ├─ Domenii de conținut (Dn) ── content items (text from the programă)
 └─ Concept nodes (project-defined)  ── serve ≥1 CS, have prerequisites
        └─ Lessons (content/…) ── target ≥1 concept node; each step tags the CS it serves
               └─ Steps
```

- The official parts (`competente_*`, `domenii`) are transcribed or closely paraphrased and keep the
  official codes.
- **Concept nodes** are this project's design layer: the smallest unit worth a lesson, with
  prerequisites forming a DAG. They are the unit of mastery tracking and spaced review.
- Schema: [`curriculum/schema/curriculum.schema.json`](../curriculum/schema/curriculum.schema.json).

## 2.4 Identifiers

| Object | Pattern | Example | Stable? |
|---|---|---|---|
| Programme | `<cc>-<discipline>-<variant>-<grade>` (`discipline` = code from `curriculum/disciplines.yaml`) | `ro-mat-tc-ix` | yes |
| Competență specifică | `[<grade>.]CS.<n>.<m>`: the official numbering with a `CS.` marker, grade prefix when the programă has one; the CG number is the second-to-last component (programe with a sub-level have longer codes such as `CS.1.2.1`, still tied to `CG.2`) | `IX.CS.3.2` | per edition |
| Domain | `D<n>` | `D2` | per edition |
| Concept node | `<area>.<slug>` | `progresii.aritmetice-termen` | yes, never reused |
| Lesson | `<cc>-<discipline>-<grade>-<slug>-<NNN>` | `ro-mat-ix-progresii-001` | yes, never reused |
| Step | `s<n>` | `s3` | within lesson; never renumbered after release |
| Domain content item | `D<n>.<k>` (1-based) | `D2.1` | per edition |

## 2.5 Editions and change handling

When the ministry revises or replaces a programă:

1. Add a **new edition file**; do not overwrite the old one. Mark the old one `superseded`.
2. Produce a diff report (added / removed / reworded CS and content items).
3. Re-map concept nodes; nodes whose CS vanished are kept but flagged `orphaned`.
4. Lessons tagged with changed CS go back to `in-review`.
5. Publish a new content-pack version noting the edition (spec 04 §4.8).

## 2.6 Coverage rules (release gate)

For each programme being released:

| # | Rule |
|---|---|
| R1 | Every CS is served by ≥ 1 concept node. |
| R2 | Every concept node has ≥ 1 released lesson. |
| R3 | Every CS has ≥ 3 graded steps tagged to it in released lessons, from ≥ 2 distinct lessons (details in §2.9). |
| R4 | Every content item `Dn.k` is listed in the `covers` of ≥ 1 concept node (mechanical), and a reviewer confirms adequacy. |
| R5 | Prerequisite graph is acyclic and every prerequisite exists. |
| R6 | Programme `status` is `official`, with `order` filled in. |

`tools/validate --coverage` prints the gate report (spec 07 §7.5). R1, R4 and R5 are hard errors in
every run (the report shows R4 and R5 as `ok` because any violation has already failed the run);
R2, R3 and R6 are computed from released lessons and the programme's `source`, and only `--gate`
makes them fatal (for release branches).

## 2.7 Variants and overlays

- **Profiles:** the same grade has several programe (e.g. TC vs. specializations with CS hours).
  Each is a separate programme file; lessons may serve several programmes.
- **Teacher reserve:** the math programă reserves ~25% of time for the teacher (other programe state their own share). We do not fill it; it is
  a place for supplementary lessons tagged `enrichment`.
- **Exam overlays (later):** Evaluarea Națională and Bacalaureat syllabi are modelled as overlay
  files referencing CS and concept nodes, adding exam-style practice sets.
- **National-minority-language programe** are separate programmes with the same structure.

## 2.8 What a CS id looks like for other disciplines

The math seed's codes look like `IX.CS.3.2`. Other programe number their competențe differently
(for instance `1.1`, `2.3` without a grade prefix). The curriculum file keeps the printed code in
`official_code` and the project id is built as `CS.<n>.<m>`, with a grade prefix only when the
programă uses one. IDs are unique **within a programme**; a lesson serving several programmes
lists the others under `also_serves` (spec 04 §4.3), so ids never need to be globally unique.

## 2.9 Release gate details (clarifications to §2.6)

- **R3** counts *graded* steps (every type except `explain` and `reflect`; a `manipulate` step counts
  only when it has an `answer`) in **released** lessons that are not `enrichment`.
  A step counts for a CS if its `serves` lists it. The ≥ 3 steps must come from ≥ 2 distinct
  lessons; review cards are the same steps resurfaced and do not count twice.
- **R4** is checked mechanically: every domain content item `Dn.k` must be named in the `covers`
  list of at least one concept node. Whether the coverage is *adequate* is a reviewer judgement.
- **R6** requires `status: official` and a non-null `source.order`.
- Gate failures are reported by `tools/validate --coverage`; `--gate` makes them fatal on release
  branches.

## 2.10 Delivery order

1. Matematică TC, clasa a IX-a (pilot of the whole pipeline).
2. Matematică X–XII, in step with the rollout calendar (2.2), then V–VIII.
3. Every other discipline in the registry (spec 11). All 39 are currently `seeded`, but only 38 have
   programme files and draft seed lessons (`ant` has none yet; the validator warns). A discipline is only *released* programme by
   programme, once the reviewers its panel requires (spec 08 §8.1, §8.8) are secured.
4. Disciplines whose status is `planned` or `later` (none today) wait for a qualified reviewer or
   for the widgets they need, as described in spec 11 §11.1.

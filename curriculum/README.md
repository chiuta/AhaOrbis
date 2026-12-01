# curriculum/

Official programe as data, plus the registry of disciplines. See
[`spec/02-curriculum.md`](../spec/02-curriculum.md) and [`spec/11-disciplines.md`](../spec/11-disciplines.md).

```
disciplines.yaml                        registry: all disciplines, codes, levels, status
schema/curriculum.schema.json           programme file schema
schema/disciplines.schema.json          registry schema
<country>/<programme-id>/programa.yaml  one edition of one programă
```

| File | Status |
|---|---|
| `disciplines.yaml` | 39 disciplines (38 with programmes); names and grades to be reconciled with the approved plans (`verify: true`) |
| `ro/mat-tc-ix/programa.yaml` | the pilot: `official`, structure verified 2026-11-30 against MO I nr. 4 bis/8.I.2026; approving order OMEC 6.930/2025 recorded (confirm on the MO front page); verbatim CS wording still to confirm |
| `ro/*/programa.yaml` (908 programmes) | 651 `official`, 256 `draft-consultation`, 1 `superseded`; each file's `source.verified` records whether structure or text was compared with the source; `validate --coverage` prints the release gates per programme |
| `ant` (Educație antreprenorială) | registered as `seeded` but **no programme file or lesson exists yet**; `validate` warns about it |

## Adding or updating a programme

1. Copy an existing `programa.yaml`; set `programme.id`, `discipline` (a registry code), `variant`,
   and `source` (publisher, document, url, `order`, `publication`, `edition_label`, `retrieved`).
2. Transcribe CG, CS and domains with their official codes (paraphrase long text; keep the printed
   code in `official_code` when ids differ).
3. Add concept nodes with prerequisites and `covers` (every CS served, every content item covered).
4. Run `python tools/validate/validate.py --coverage`.
5. For a revised edition, add a new file and mark the old one `superseded`
   (spec 02 §2.5). Never edit an approved edition in place.

## Outlines (`status: outline`)

The schema still allows `status: outline` (the project's own draft of competences, domains and concepts, `verified: none`; not an official text and never to be cited as one). **None remain in the data:** every outline was either replaced by the official or consultation-stage text or removed (see `spec/audit`, addendum 23). The one leftover project-written file is `ro-lcl-other-ix`, marked `superseded` and kept only because its seed lesson still points to it. To promote an outline, replace its CG/CS with the wording of the current programă, set `status: official`, `source.order` and `verified: structure`, and let the release gates run. R6 fails for outlines by design.

## Known data limit: fragmentary content items

`tools/validate/validate.py` warns about content items whose parentheses do not balance (46 items in 6 programmes on 2026-12-01, mostly vocational tables and instrument repertoire; the number changes whenever programme files are repaired, so run the validator for the current figure). They are fragments from multi-column PDF tables or items cut at the 170-character limit. Competences (CG/CS), which are the basis of the lessons, are not affected. Before a lesson relies on such an item, a reviewer must compare it with the source page; rejoining the fragments by script would invent text.

## Known data limit: cloned lesson bodies

The validator warns when two lessons have identical steps (type, prompt, options). None remain on 2026-12-01 (earlier passes rewrote them); a new clone is a warning again and should get programme-specific content during teacher review.

The validator also warns about near-clones: two lessons in different programmes whose step prompts and options have 4-gram word-shingle Jaccard similarity of at least 0.6 (lessons with fewer than 8 shingles are skipped). The warning is on the later file ("lesson text nearly identical to <other> (similarity 0.xx): write programme-specific content") and is cleared by rewriting the lesson with programme-specific content.

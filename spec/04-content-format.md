# 4. Content format

Content is **data**: authored in YAML 1.2, validated against JSON Schema, shipped as versioned,
hashed packs.

- Lesson schema: [`content/schema/lesson.schema.json`](../content/schema/lesson.schema.json) (`ahaorbis/lesson@0.2`)
- Curriculum schema: [`curriculum/schema/curriculum.schema.json`](../curriculum/schema/curriculum.schema.json)
- Discipline registry schema: [`curriculum/schema/disciplines.schema.json`](../curriculum/schema/disciplines.schema.json)
- Worked example: [`content/ro/mat/ix/ro-mat-ix-progresii-001.yaml`](../content/ro/mat/ix/ro-mat-ix-progresii-001.yaml)
- Fixtures (one valid file with all 15 step types, plus invalid ones): `content/schema/fixtures/`

## 4.1 Why YAML + JSON Schema

Teachers can read and edit it, diffs are clean in review, the schema gives editors autocomplete and
CI a hard gate (ADR 0005). Content contains **no executable code**.

### YAML rules (normative)

YAML 1.1 parsers silently turn `1:20` into the number 80, `no` and `yes` into booleans and `012`
into an octal number, which corrupts ratios, times and English answers. Therefore:

1. Content MUST be parsed as **YAML 1.2, safe** mode (no custom tags, no merge-key tricks,
   duplicate keys are errors). The validator and the pack builder enforce this.
2. Anything that is text but looks like a number, time, date or boolean (`1:20`, `2026-11-30`, `no`)
   SHOULD still be quoted by authors; the validator's schema checks catch the cases where it is not.
3. Numbers use a decimal point in YAML (`2.5`); the decimal comma is for displayed prose only.
4. Files are UTF-8 without byte-order mark, use LF line endings and contain no tabs (the validator rejects BOM, CR and tab characters). Symlinks are not allowed in `content/` and `curriculum/`.
5. Files are at most 1 MiB. Anchors and aliases are allowed but limited: at most 500 aliases per
   file, and an alias must not appear inside an anchored collection (no nested expansion, so no
   "billion laughs" files). Flow collections (`[` `{`) may nest at most 64 deep and block indentation
   may reach at most 200 columns, because the YAML scanner becomes super-linear on deeper input. The
   validator enforces all three limits before it parses the file.

## 4.2 Directory layout

```
content/<lang>/<discipline>/<grade>/<lesson-id>.yaml
content/<lang>/<discipline>/misconceptions.yaml     (later)
content/<lang>/<discipline>/<grade>/assets/<lesson-id>/…
content/schema/lesson.schema.json
content/schema/fixtures/                             (test data only)
```

One lesson per file. File name = lesson id. `<discipline>` is the code from the registry
(`mat`, `rom`, `ist`, …); `<lang>` equals the lesson's `lang`.

## 4.3 Lesson object (summary)

| Field | Required | Notes |
|---|---|---|
| `schema` | ✔ | `ahaorbis/lesson@0.2` |
| `id` | ✔ | immutable; spec 02 §2.4 (`<cc>-<discipline>-<grade>-<slug>-<NNN>`) |
| `title`, `lang`, `grade` | ✔ | `grade` is a roman numeral, `CP`, or digits for primar classes |
| `programme` | ✔ | primary `programme.id` in the curriculum file |
| `also_serves` | ✘ | `[{programme, serves[]}]` for other programmes this lesson also serves |
| `concepts` | ✔ | concept node ids this lesson teaches |
| `serves` | ✔ | CS ids of the primary programme; MUST equal the union of step `serves` |
| `estimated_minutes` | ✔ | 3–20 |
| `status` | ✔ | `draft` → `in-review` → `pilot` → `released` → `deprecated` |
| `authors`, `reviewers` | ✔ / ✘ | `pilot` and `released` lessons MUST have ≥ 1 reviewer (schema-enforced) |
| `ai_assisted` | ✘ | disclosure only |
| `enrichment` | ✘ | supplementary lesson for the teacher reserve; not counted in release gates |
| `content_notes` | ✘ | `sensitive-topic`, `contested-topic`, `religion`, `politics`, `health`, `mature-theme`: triggers the extended review panel (spec 08 §8.8) |
| `license` | ✔ | `CC-BY-SA-4.0` |
| `misconceptions` | ✔ | id + description; referenced by steps |
| `steps` | ✔ | 3–40 |

## 4.4 Step object

Common fields: `id` (`s<n>`), `type`, `phase`, `prompt` (Markdown subset + KaTeX, ≤ 2000 chars),
`serves`, `difficulty` (1–5), `hints` (≤ 3, ≤ 400 chars each), `on_correct`, `on_wrong[]`
(`match`, `misconception`, `feedback`), `alt_text`, `media[]`, `review_card`, `verify`.

Fields per type (anything else is an error):

| Type | Extra fields | Answer shape |
|---|---|---|
| `explain` | – | none |
| `numeric` | – | `{value, tolerance?, unit?}` |
| `expression` | – | `{value, variables[], check?}` |
| `choice` | `options[{id,text,misconception?,feedback?}]`, `select: single|multiple` | `{correct:[ids]}` |
| `reorder` | `items[{id,text}]` | `{order:[ids]}` (a permutation) |
| `match` | `left[]`, `right[]` | `{pairs:[{left,right}]}` (every left once) |
| `categorize` | `items[]`, `categories[]` | `{assign:{itemId: categoryId}}` (every item) |
| `fill` | `text` with `{{id}}` placeholders, `blanks[{id}]` | `{blanks:[{id, accept[], numeric?, tolerance?}]}` |
| `text` | – | `{accept[], diacritics: strict|ignore, case: strict|ignore}` |
| `select-text` | `tokens[{id,text}]` | `{select:[tokenIds]}` |
| `hotspot` | `image` (a media id), `regions[{id,label,shape,coords}]` | `{regions:[ids]}`; `alt_text` required |
| `manipulate` | `widget`, `props`, `exploratory?` | optional `{…}`; needs an answer **or** `exploratory: true` |
| `plot` | `widget`, `props` | `{kind: function|points|region, value}` |
| `code` | `language`, `starter?`, `tests[{input,expected,hidden?}]` | graded by running `tests` |
| `reflect` | `rubric[{id,text}]`, `model_response?` | none: self-assessed, never graded |

### Media

`media[]` items are `{id, kind: image|audio|video, src, license, source, attribution?, alt?, transcript?, captions?}`.
`license` is one of `CC0-1.0`, `CC-BY-4.0`, `CC-BY-3.0`, `CC-BY-SA-4.0`, `CC-BY-SA-3.0`,
`LicenseRef-PublicDomain`; `source` is required; `attribution` is required for every CC BY and
CC BY-SA license. `src` is relative to the lesson's grade directory (`assets/<lesson-id>/…`), may
contain only `A-Z a-z 0-9 . _ / -`, and MUST NOT contain `..` (schema pattern; the validator also
checks that the resolved path stays inside the lesson directory and that the file exists). Images
require `alt`; audio and video require a `transcript` (and video SHOULD have `captions`). A step
that embeds an image in its prompt MUST have `alt_text`.

### Text normalisation for `text` and `fill`

Before comparison: trim; collapse whitespace; Unicode NFC; case folding unless `case: strict`;
diacritics are significant unless `diacritics: ignore`. For Romanian, the cedilla forms (ş, ţ) and
comma-below forms (ș, ț) are treated as the same letter *in the pupil's input only*; stored content
must use comma-below.

## 4.5 Text and math

- Markdown subset: paragraphs, emphasis, lists, tables, images, KaTeX (`$…$`, `$$…$$`).
- **No raw HTML** (validator error). No remote URLs except `https` links in `explain` steps,
  rendered as external.
- Formulas render to accessible MathML (spec 09). KaTeX runs with `trust: false`, strict mode and a
  macro-expansion limit (spec 05 §5.10).

## 4.6 Answer keys and the `verify` block

A key typed by the author is not evidence. Every `numeric` and `expression` step carries
`verify: {sympy: "<expression>"}`: an **independent derivation** of the key from the problem's own
data (e.g. `12 + (5-1)*2`), not a copy of the key. `tools/validate`:

1. parses the derivation in a restricted grammar (digits, operators, a small allowlist of function
   names, declared variables; no attribute access, no `__`, ≤ 300 chars) and evaluates it, both under
   a CPU time limit (an alarm that sympy swallows still counts as a timeout);
2. checks that it equals the key (numeric within tolerance; expression by symbolic equivalence);
3. checks that no `on_wrong.match` equals or is equivalent to the key.

Missing `verify` is a warning on `draft`/`in-review` and an **error on `pilot`/`released`**. Steps of
other types are verified by their structural checks (§4.7) and by the human reviewer. The validator
never evaluates anything outside that grammar, because pull requests are untrusted input (spec 12).

## 4.7 Validation and lint

`tools/validate` MUST run in CI and fail on:

1. YAML errors (including duplicate keys) and JSON Schema violations.
2. Unknown concept, CS, programme, discipline or misconception ids; grade not in the programme's
   grades; lesson id not matching programme/discipline/grade; directory discipline or grade not
   matching the lesson's programme or `grade`.
3. `serves` mismatch (lesson vs. steps); `also_serves` pointing at unknown programmes or CS.
4. Duplicate ids; file name ≠ lesson id; directory language ≠ lesson language; unreadable,
   oversized, alias-bomb or over-nested YAML; BOM, CR or tab characters; symlinks (§4.1).
5. Structural answer errors per type (§4.4 table), e.g. an order that is not a permutation, a blank
   without a placeholder, a hotspot region that does not exist; a `manipulate` step with neither an
   `answer` nor `exploratory: true`; `verify` on a step that is not `numeric` or `expression`.
6. Key verification (§4.6).
7. Missing `alt_text`/`transcript`; steps over limits; > 3 hints; an `explain` step or a `formalize`
   phase as the opening step; missing `hook`/`discover`/`transfer` phase; a lesson with no graded step.
8. Raw HTML; external links outside `explain`; cedilla diacritics (ş ţ) in Romanian content; an SVG
   asset with script, event handlers, embedded objects or any non-local reference (no tracking pixels).
9. Two options of one `choice` step with the same text (whitespace-normalised, case-sensitive).
10. For `pilot` and `released` lessons: reviewers missing from, inactive in, or not registered for the
    discipline in `governance/reviewers.yaml`; an author who is also a reviewer; fewer distinct
    reviewers than the panel size (spec 08 §8.1).

Warnings (do not fail the build, reviewers must look): decimal point in Romanian prose, a distractor
without feedback, a last hint that appears to contain the answer, difficulty dropping by more than
1, unused misconceptions, step ids not `s1..sn`, a correct option more than 1.5x longer than every
distractor (length gives the answer away), a lesson whose steps are identical to another lesson's
(cloned body), a lesson whose step prompts and options are nearly identical to those of a lesson in another programme (4-gram Jaccard similarity >= 0.6: near-clone), and, for programme files, content items with unbalanced parentheses (extraction
fragments).

`tools/validate --selftest` runs the fixtures: `valid-*.yaml` must be clean and every
`invalid-*.yaml` must fail, and the first line of each (`# expect: <text>`) must occur in one of its
errors, so a fixture cannot pass for the wrong reason. Checks that need a registry or a programme
(reviewer independence, programme graph, release gates, YAML limits, answer-key edge cases) are
covered by built-in unit cases in the same run. A new check ships with a new invalid fixture or unit
case.

## 4.8 Content packs

A pack is a deterministic `.zip` built by `tools/pack/pack.py` (ADR 0011):

```
manifest.json            canonical JSON: format "ahaorbis/pack@0.1", id, version,
                         files: [{path, sha256, size}]
files/<path>             lessons, curriculum, media (allowed extensions only:
                         .yaml .json .md .txt .svg .png .jpg .jpeg .webp .mp3 .ogg .vtt)
signatures/<keyid>.sig   detached Ed25519 signature over the exact bytes of manifest.json
```

Descriptive metadata (language, programme, curriculum edition, minimum engine version) is an
ordinary file `files/pack.yaml`, covered by the manifest; its schema arrives with the engine.

- SemVer: **major** = ids removed/renumbered or edition changed; **minor** = lessons added;
  **patch** = text/feedback fixes.
- **Reproducible:** fixed timestamps, sorted entries, no compression: the same input gives the same
  bytes, so anyone can rebuild a pack and compare it with the signed one.
- **Verification fails closed** and is offline: every entry must be listed in the manifest and match
  its hash; names are checked for traversal, absolute paths, backslashes, symlinks and duplicates;
  size caps apply (5000 files, 20 MiB per file, 100 MiB total); file names that differ only by letter
  case are refused (they overwrite each other on some systems); then at least `threshold` distinct
  signatures must verify against keys in `governance/trusted-keys.json` that are not revoked or
  expired. A command-line `--threshold` can raise the threshold of the trust file, never lower it. A digest alone only detects corruption; the signatures defend against a malicious mirror.
- The app MUST refuse to replace an installed pack with a lower version of the same id (rollback).
- Pupil progress is keyed by lesson/step ids, so patch and minor updates never lose progress.

## 4.9 Localization of content

A translation is a separate pack with the same lesson ids and step ids and `lang` set to the target
language. It MUST NOT change answers; it MAY adapt names, currencies and examples. A translation
that lags the source is flagged in the UI. Numbers, dates and notation follow the target language's
conventions (spec 09). Translations of discipline content are reviewed by a native-speaking teacher
(spec 08); machine translation is a draft, never a release.

## 4.10 Assets

SVG preferred (scalable, themeable) but only as static art: no `<script>`, event handlers,
`foreignObject` or external references (the validator refuses them; players MUST render SVG through
`<img>` or an equivalent sandbox); PNG/WebP/JPEG only for photographs; audio as Ogg (Opus or Vorbis)
or MP3 (the only audio extensions `tools/pack` accepts; AAC and video files are not yet packable and
need a pack-format change first). Each
asset has a license and source recorded in `assets/<lesson-id>/ASSETS.yaml` and in the step's
`media`. No third-party assets without a compatible license (spec 10). Maps and artworks have extra
rules per discipline (spec 11).

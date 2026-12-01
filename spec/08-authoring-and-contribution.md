# 8. Authoring and contribution

## 8.1 Roles

| Role | Responsibility |
|---|---|
| Author | drafts lessons from a concept node brief |
| Subject reviewer | a practicing teacher: accuracy, pedagogy, grade-appropriate language |
| Language editor | Romanian register, typography, notation (spec 03 §3.8) |
| Accessibility reviewer | alt text, keyboard path, reading order, contrast, screen-reader pass |
| Source reviewer | for history, geography, civics, religion, health: checks every factual claim and source, and that contested matters are presented fairly (§8.8) |
| Native-language reviewer | for every language other than Romanian: a native-speaking teacher of that language |
| Curriculum steward | owns programme files, editions, coverage report |
| Maintainer | merges, releases, owns the spec |

One person MAY hold several roles but MUST NOT review their own lesson. The validator enforces this for `pilot` and `released` lessons: reviewers are listed in `governance/reviewers.yaml` for the discipline, are not authors, and meet the panel size (standard 1, extended 3; ADR 0013). The extended size applies when the discipline is `review_panel: extended` or the lesson has `content_notes`. The validator counts distinct registered reviewers only; it cannot check the roles named in §8.8 (source reviewer, outside reviewer), so the pull-request reviewers confirm those.

## 8.2 Lesson workflow

```
draft ──► in-review ──► pilot ──► released ──► deprecated
 (author)   (reviewers)  (pupils)   (maintainer)  (superseded / orphaned)
```

1. **Brief.** From the curriculum file: concept node, CS served, prerequisites, known misconceptions.
2. **Draft.** Follow the template (spec 03). Run `tools/validate` locally.
3. **Review.** Subject reviewer completes the checklist (§8.3); language editor and accessibility
   reviewer sign off.
4. **Pilot.** Target: ≥ 8 pupils of the target grade across ≥ 2 settings (class, home), observed or
   with structured feedback; record confusion points, time on step, wrong-answer patterns. Revise.
   *(Numbers are targets to tune after the first lessons.)*
5. **Release.** Maintainer merges, status → `released`, pack version bumped.
6. **Maintain.** Feedback issues are triaged; programme changes put affected lessons back to
   `in-review` (spec 02 §2.5).

## 8.3 Reviewer checklist

- [ ] Content correct; every numeric/algebraic key has an independent `verify` derivation, and every other key was checked by the reviewer.
- [ ] Serves the CS it claims; nothing beyond the programă presented as required.
- [ ] Opens with a problem the pupil can attempt unaided.
- [ ] Each distractor / `on_wrong` is a realistic error with useful feedback.
- [ ] Hints ladder from general to specific; last hint does not give the answer.
- [ ] Difficulty rises sensibly; 3–20 minutes (`estimated_minutes`).
- [ ] Language is clear for the grade; terminology matches the programă; notation per spec 03 §3.8.
- [ ] No copied text or figures; assets licensed and recorded.
- [ ] Accessible: alt text, transcripts for audio, no color-only meaning, keyboard-completable (including drag steps).
- [ ] Discipline checklist in spec 11 for this discipline passed.
- [ ] Nothing in the lesson collects, scores or stores sensitive information about the pupil.

## 8.4 AI-assisted drafting policy

- Allowed for first drafts, hint ideas, distractor brainstorming, and translation drafts.
- Not allowed: releasing anything without a human subject reviewer; trusting AI-computed answers
  (keys are verified by an independent computation); copying generated text that reproduces a
  protected source.
- Set `ai_assisted: true` in the lesson. The flag is informational and never changes the review path.

## 8.5 Sources and copyright

- Write original text and figures. Official programe may be quoted briefly and cited.
- Past national-exam papers, textbooks, and other products' content MUST NOT be reproduced. Create
  new exam-style items modelled on the *format* only.
- Third-party images/sims only under a compatible open license, recorded in `ASSETS.yaml`.

## 8.6 Contributing process

1. Open an issue ("Lesson proposal: `<concept node>`") or pick an unclaimed node from the coverage
   report.
2. Fork, branch, add the lesson file; sign off commits (DCO).
3. Open a PR using the pull-request template (`.github/PULL_REQUEST_TEMPLATE.md`); CI runs `validate`, the self-tests, the generator diff, `reuse lint` and the DCO check (spec 07 §7.4).
4. Reviewers are requested automatically by path (CODEOWNERS).
5. Contributions are licensed as the file they change (code: MPL-2.0; content: CC BY-SA 4.0) and
   certified with the DCO (`DCO` file); there is no CLA.

## 8.7 Proposing a new course

Open an issue with: subject and grades; the programă and edition; why now; who will review; a
draft concept graph. The curriculum steward adds the programme file; authoring then proceeds per
concept node.

## 8.8 Extended review panel (sensitive and contested subject matter)

A lesson needs the extended panel when its discipline is marked `review_panel: extended` in the
registry or its `content_notes` is non-empty. The panel is **three people**, none of them the
author: a subject reviewer, a source reviewer, and a reviewer from outside the author's community
or institution (a teacher at a different school, or, for minority and denominational content, a
member of the community concerned plus a neutral reader).

The panel checks that: facts are sourced and dated; contested questions present the main
positions in their strongest honest form without recommending one; language is neutral and
age-appropriate; no group is presented through stereotypes; no real private person is named; and
nothing asks the pupil for personal disclosures. Disagreements are recorded in the pull request
and resolved by the maintainer after the stated comment period (spec 10 §10.4).

## 8.9 Child safety in content

Pupils are minors. Lessons MUST NOT: ask for names, ages, addresses, photos, or contact details;
link to social or chat services; present instructions for dangerous experiments beyond what the
programă prescribes for supervised school settings; give medical, legal or financial advice; or
use fear, shame or social comparison as motivation. Reflection steps (`reflect`) are private and
stay on the device.

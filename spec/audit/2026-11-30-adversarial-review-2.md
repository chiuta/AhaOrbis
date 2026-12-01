# Adversarial review, round 2 (2026-11-30)

Scope: everything in the repository after round 1, plus facts that could be checked outside it
(trademark registers via public mirrors, GitHub changelog, Ministry pages, Romanian copyright law).
Method: assume each claim is false, each input hostile, each decision wrong, and try to show it.
Note: the project rename (finding 1) was applied with `tools/brand/rename.py`, which also rewrote the
old name inside round 1's text; the content of round 1 is otherwise unchanged except for a status note.

Severity: **Critical** = would stop a release or invite legal action; **High** = a promise the
project makes would be false or unenforced; **Medium** = real weakness; **Low** = inconsistency.

| # | Sev. | Finding | Resolution | Status |
|---|---|---|---|---|
| 1 | Critical | The working name AhaOrbis collides with **AHA!**, a registered software mark of Aha! Labs Inc. in classes 9 and 42 (with further AHA! marks including AHA! ACADEMY); ORBIS is registered or used by several owners in classes 9 and 42. Both halves were risky. | Renamed to **AhaOrbis**; other candidates screened and rejected (Zetesis, Manthano, Heurisko, Synesis); `tools/brand/rename.py` makes any later rename one command; conditions before release in ADR 0009. | Mitigated; official clearance still open |
| 2 | High | Licence undecided; AGPL + DCO cannot serve the App Store; outside code blocked. | **MPL-2.0** code, **CC BY-SA 4.0** content, **DCO**, no CLA (ADR 0007 accepted); REUSE map, license texts, `reuse lint` in CI; headers fixed. | Fixed |
| 3 | High | "Trade-free" cannot be enforced by any open-source licence; forks could add ads under our name. | `TRADEMARKS.md`, spec 10 §10.7, ADR 0012: the name is only for builds that keep the promise. | Fixed as policy; registration pending |
| 4 | High | `--selftest` only checked that invalid fixtures fail, not why: a fixture could fail for a wrong reason and leave its check untested. | Every invalid fixture declares `# expect: <text>`; the selftest requires that error. 19 invalid fixtures, plus two new media-licence fixtures. | Fixed |
| 5 | High | Reviewer rules were not enforced: a made-up reviewer, self-review or one person listed three times passed. | `governance/reviewers.yaml` + schema; validator checks registry, discipline, activity, independence and panel size (standard 1, extended 3); 10 unit cases (ADR 0013). | Fixed in tools; no reviewers exist |
| 6 | High | Signature scheme was "TBD"; digest-only packs do not stop a malicious mirror. | ADR 0011 and `tools/pack`: reproducible ZIP, canonical manifest, Ed25519, k-of-n (default 2), expiry and revocation; 17 attack cases in `--selftest` (tamper, extra, missing, duplicate key, garbage, untrusted, revoked, expired, traversal, absolute path, backslash, symlink, disallowed type, threshold 0). | Fixed in tools; no keys exist |
| 7 | Medium | Approving order unknown, so R6 failed. | Found: **OMEC nr. 6.930/2025 (19.12.2025)** (number in Ministry press release 02/2026, date in press release 218/2025). Recorded; R6 passes. The number is secondary evidence: confirm on the Monitorul Oficial front page. | Fixed; confirm |
| 8 | Medium | CI used floating action tags and unlocked dependencies; the `ubuntu-26.04` label was unconfirmed. | Label confirmed (GitHub changelog: Ubuntu 26.04 runner GA 2026-09-17). `actions/checkout` pinned to the v6.1.0 commit; no third-party actions; system Python ≥ 3.13 check; `pip --require-hashes` lockfile; Dependabot; concurrency; DCO, REUSE, pack and DCO self-tests and a generated-files diff added. | Fixed |
| 9 | Medium | Generated files (lesson schema, site, spec 11 tables) had generators outside the repo with absolute paths to a directory that does not exist. | Generators shipped in `tools/gen/` with repo-relative paths; `mk_disciplines_doc.py` added; CI regenerates and diffs; generation verified idempotent. | Fixed |
| 10 | Medium | Media `license` was free text; NC/ND licences or missing attribution could enter lessons and break CC BY-SA redistribution. | Schema allows CC0, CC BY 3.0/4.0, CC BY-SA 3.0/4.0, public domain; `source` required; `attribution` required for BY/BY-SA; two fixtures. | Fixed |
| 11 | Medium | Presentation pages: inline `style` attributes, `innerHTML`, no CSP, `../` links that break when hosted elsewhere, hand-typed counts that go stale. | Hash-only CSP (`default-src 'none'`), `textContent`, `no-referrer`, `AHAORBIS_REPO_URL` for absolute links, counts computed from the repo. Tested in headless Chrome with CSP active: no console errors; demo works in both languages; WCAG contrast ≥ 6.1 (light) and ≥ 7.7 (dark). | Fixed |
| 12 | Medium | `LICENSES/README.md` made REUSE invalid; nothing enforced REUSE. | Merged into `LICENSE.md`; `reuse lint` passes (91/91 files); CI step. | Fixed |
| 13 | Medium | Seed lesson and registry could claim review that does not exist. | `released` impossible until reviewers exist (finding 5); lesson stays an unreviewed AI-assisted draft. | Fixed |
| 14 | Low | Spec 10 said "only system fonts are bundled", spec 06 says self-hosted OFL fonts. | Spec 10 aligned with spec 06. | Fixed |
| 15 | Low | ADRs 0005, 0008, 0010 were "Proposed" although implemented and tested. | Accepted; 0004 and 0006 remain Proposed on purpose (prototype and library choice pending). | Fixed |
| 16 | Low | Spec 04 §4.8 described a `pack.json` format that no tool produced. | Rewritten to match `tools/pack`. | Fixed |
| 17 | Low | DCO sign-off keeps a real name and e-mail in public history (GDPR tension). | CONTRIBUTING says so; pseudonym allowed; threat T22. | Documented |
| 18 | Low | Licences of planned dependencies were stated without a source. | `THIRD_PARTY.md` marks them "re-verify at adoption"; tool dependencies are listed with licences. | Documented |
| 19 | Info | Registry names vs framework plans (OMEC 4350/20.06.2025): the seven areas match; discipline names and grades could not be reconciled because the plan PDFs could not be opened. | Recorded in spec 11 §11.1. | **Open** |
| 20 | Info | The statement that programe are not protected by copyright rests on Law 8/1996 art. 9 lit. b ("textele oficiale de natură politică, legislativă, administrativă, judiciară"). Whether a programă annex to a ministerial order is such a text is an interpretation. | Kept as "to confirm with counsel"; the project still paraphrases and cites. | **Open (counsel)** |

## Residual risks (not fixable by editing files)

1. The name is not cleared: only public web search was possible; TMview, EUIPO, OSIM, handles and
   domains were not searched. "AhaOrbis" could still collide.
2. No reviewers, no pilots and no signing keys exist. The tooling blocks release until they do.
3. MPL-2.0 on iOS rests on precedent (Firefox for iOS ships under it), not on a statement by Apple.
4. CC BY-SA content can be reused commercially by anyone, including for AI training. Intended.
5. The Ministry's page for the approving order did not itself print the number; two press releases
   agree on it.
6. A single maintainer is still a single point of failure until two keys and a second reviewer exist.

## Verification run for this round

`validate.py --coverage` OK (R1, R4, R5, R6 pass; R2, R3 fail because no lesson is released);
`validate.py --selftest` 30/30 (20 fixtures + 10 reviewer cases); `pack.py --selftest` all 17 pass;
`check_dco.py --selftest` 4/4; `reuse lint` compliant; no broken relative links; generators idempotent.

## Addendum: content pass for all disciplines (same day)

Request: add content for every discipline. Result and caveats:

- 29 new programme **outlines** (`programme.status: outline`, `verified: none`) and 29 new **draft seed lessons**
  (about 4 steps each), plus a second mathematics lesson (`ro-mat-ix-progresii-002`). Total: 30 programmes, 31 lessons.
  All pass the validator with no warnings; every numeric answer key has a `verify.sympy` derivation.
- The outlines are **not official programe**. Their competences and domains are the project's own scaffold.
  Only `ro-mat-tc-ix` is checked against the Monitorul Oficial. R6 fails for every outline by design.
- Every lesson is AI-drafted and unreviewed (`ai_assisted: true`, `reviewers: []`), so none can be released.
- Sensitive or language-specific cases need people before any pilot: `rel` (the cult must approve),
  `imn` (co-review by each minority), `lmt` (Hungarian draft needs a native teacher), `lcl` and `lmo`.
- `curriculum/schema`: new status value `outline`. Registry: all 30 disciplines are now `seeded`; the
  definition of `seeded` was widened accordingly and documented in spec 11 and spec 02.
- Found while doing this: `tools/gen/mk_site.py` and `mk_disciplines_doc.py` imported PyYAML, which is **not in the
  hash-locked requirements**, so the CI "generated files" step would have failed. Both now use `ruamel.yaml`.
  The CI step also regenerates `spec/11-disciplines.md`, which it previously did not.
- Historical dates in the Unirea lesson are given in the old style and say so.

## Addendum 2: searching for what was still missing (same day)

Found and used:
- **Approving order, corroborated.** The Bacalaureat 2030 exam programmes (MO Partea I nr. 737 bis / 2.IX.2026) cite
  "OMEC nr. 6930/2025" and give annex numbers (Biologie IX = annex 35). The number is now confirmed from a Monitorul
  Oficial text. The signing date was not found in any reachable source, so it still rests on a Ministry press release.
- **Later approvals** exist: OMEC 3224/2026 (programe added), OMEC 3716/2026 (320 programme, MO 410 bis / 14.V.2026,
  applied from class IX in 2026-2027) and OMEC 4106/2026 (classes X and XII, per the Biologie exam programme).
- **Framework plan, class IX TC** (OMEC 4350/2025, annex 4): discipline names now recorded in spec 11 §11.1, with the
  registry consequences (TIC instead of Informatică in the trunk; "Disciplină socio-umană"; psi/log/soz/eco/fil are CS options).
- **Two more official programmes** added: Istorie IX (TC, annex 5, MO 4 bis/8.I.2026) with CG and CS texts and content domains,
  and Biologie IX (TC/CS, annex 35) with CG names, CS codes and domains. Istorie's content list may be cut short; Biologie's
  CS texts are summaries. Both are `verified: structure`, not `text`. The earlier outline for Biologie was replaced
  (its lesson was re-pointed to the official CS codes). A new lesson was added for Istorie IX.

Not found or not done:
- The signing date of OMEC 6930/2025; the verbatim CS wording for Matematică, Istorie and Biologie (a reading through a mirror is not a verbatim check).
- Official programmes for primary and lower-secondary (gimnaziu), which are older or being revised (for example OMEC 5111/2026 for Romanian in Hungarian-language gimnaziu); the outlines for those levels remain outlines.
- Official class IX programmes for Fizică, Chimie, TIC, Geografie, Română and the other trunk disciplines exist (annexes of OMEC 6930/2025 and 3716/2026) but were not transcribed: they sit inside multi-thousand-page PDFs that could only be read in part.
- TMview/EUIPO/OSIM, handle and domain checks: still blocked from this environment.

## Addendum 3: class IX programmes for the remaining trunk disciplines (same day)

Added from web sources, each with its own `verification_note`, plus one draft lesson each (all AI-drafted, unreviewed):
- `ro-chi-tc-ix` Chimie: approved text (MO 4 bis/8.I.2026); CG 1-2 and the 36 CS codes read, CG 3-6 and all CS wording summarised; the content domains were **not** read, so the six domains are the project's own grouping. `verified: none`.
- `ro-inf-tc-ix` TIC, `ro-fiz-tc-ix` Fizică, `ro-rom-tc-ix` Română, `ro-geo-tc-ix` Geografie: read from consultation-stage documents with blank order numbers
  (`draft-consultation`, `verified: structure`). The approved editions may differ. Fizică and Geografie were read only up to 100000 characters of longer PDFs.
- Concept-to-CS links in all programmes are the project's own design layer, not part of the official text.
- Still missing: approved texts for Română, Fizică, TIC, Geografie; Limba modernă 1 and 2, Religie, Disciplină socio-umană, Arte, Educație fizică, Dezvoltare personală (all class IX trunk disciplines);
  all of primary and lower-secondary. Total now: 36 programmes, 37 lessons.

## Addendum 4: programmes added by parallel research agents (same day)

Total now: 45 programmes, 46 lessons; every lesson AI-drafted and unreviewed.
- Class IX, consultation drafts (`draft-consultation`, `verified: structure`, order numbers blank in the sources): `ro-lmo-tc-ix` (Limba modernă 1), `ro-lmo-other-ix` (Limba modernă 2; the `other` variant value stands for LM2 because the schema has no `l2`), `ro-efs-tc-ix`, `ro-dpc-tc-ix`, `ro-rel-tc-ix` (Orthodox worship only), `ro-log-tc-ix`, `ro-mus-tc-ix`, `ro-arv-tc-ix`.
- Lower secondary: `ro-mat-gimnaziu-vii` (`official`, OMEN 3393/2017, via a school mirror; annex number unconfirmed) and `ro-rom-gimnaziu-v` (`draft-consultation`).
- Primary: `ro-mem-primar-i` and `ro-rom-primar-i` (`official`, OMEN 3418/2013 annexes via a mirror; the Română order number is inferred and marked unconfirmed). Not checked whether later orders replaced them.
- Limits: readers returned summaries, several PDFs were read only to 100000 characters, CS texts are partly summarised, hours for Muzică and Educație vizuală (0,5) are assumed, and concept-to-CS links are the project's own layer.
- Still missing: Psihologie, Educație socială, Filosofie, Economie (no class IX programme found on the same page), other religious denominations, Limba modernă 3 and minority languages, all other grades and disciplines of primary and lower secondary, and any check against Monitorul Oficial.

## Addendum 5: second wave of parallel agents (same day)

Total: 77 programmes (25 `official`, 34 `draft-consultation`, 18 `outline`), 78 lessons, all AI-drafted and unreviewed.
- Primary (OMEN 3418/2013 and 5003/2014 via mirrors): clasa pregătitoare, I–IV Matematică/Română where found, plus Științe ale naturii, Arte vizuale, Educație fizică, Limba modernă for III–IV. Preparatory-class CS codes carry no roman prefix (the schema allows only roman prefixes; not changed).
- Lower secondary (OMEN 3393/2017 copies): Matematică V–VIII, Română V–VIII, Informatică și TIC V, Fizică VI, Chimie VII, Educație fizică VI, Educație socială VII. Not confirmed that the 2017 texts apply in 2026-2027.
- Upper secondary: Matematică X (official), Chimie X and Geografie X (consultation).
- Class IX additions: six religions, five mother tongues (`variant: minoritati` for languages). Minority-language and religion lessons need review by native speakers and authorised persons.
- Gaps: Română, Fizică, Biologie, Informatică, TIC, Istorie, languages for X–XII; Matematică XI–XII; Istorie VIII, Geografie VI, Limba modernă V and other lower-secondary disciplines; Psihologie, Filosofie, Economie IX; other religions and languages; nothing checked against Monitorul Oficial.

## Addendum 6: third wave of parallel agents (same day)

Total: 112 programmes (35 `official`, 62 `draft-consultation`, 15 `outline`), 113 lessons, all AI-drafted and unreviewed.
- Upper secondary: XI–XII Dezvoltare personală, Geografie, Matematică (profil real, variant `cs`); X Română (draft, annex 171), TIC (official, annex 41 of OMEC 3716/2026), DPC, Religie ortodoxă, Educație fizică.
- Class IX: six more religions, four more mother tongues. The Polish file read may not be the mother-tongue programme (to verify). Some CS in the Ukrainian Orthodox programme carry an "X." prefix in the source, recorded as IX.
- Lower secondary (2017 copies): Istorie VI–VIII, Biologie V–VI, Educație plastică V–VI, Geografie VI–VII, Fizică VII–VIII, Chimie VIII, Informatică VI, Muzică V–VI.
- Primary: Română IV, Muzică III.
- Not reachable: rocnee.eu drafts of 21 May 2026 (Fizică, Biologie, Istorie, limbi moderne X), a binary .doc for Istorie V, several school mirrors. These remain outlines or missing.
- Still unverified: every programme against Monitorul Oficial, and whether 2017 and 2013/2014 texts still apply in 2026-2027.

## Addendum 7: verbatim upgrade from the full approved text (same day)

Total: 133 programmes (82 `official`, 36 `draft-consultation`, 15 `outline`), 134 lessons, all AI-drafted and unreviewed. 51 programmes are now `verified: text`.
- Access: after the network allowlist was widened, the full text of OMEC 6.930/2025 (signed București, 19.12.2025; Monitorul Oficial, Partea I, nr. 4 of 8.I.2026, reproduced in nr. 4 bis, three volumes, 89 annexes) was read from the edupedu copies of the Monitorul Oficial PDFs. The order date and number are now confirmed from the order text. rocnee.eu stayed unreachable; nothing was checked against the Monitorul Oficial site itself.
- Upgraded to verbatim CG and CS (annex number in brackets): Matematică IX (3), Chimie IX (4), Istorie IX (5), Religie for twelve cults (6–11, 12, 13, 14, 15, 16, 18, 19), Informatică/TIC IX (22), DPC (23), Limba modernă 1 (24), Limba modernă 2 Debutanți (25), Biologie IX (35), Geografie IX (36), Logică IX (39), Muzică IX (40), Educație vizuală IX (41).
- Approved text differs from the consultation drafts in Geografie, Logică, Muzică and Educație vizuală (domains and CS rebuilt); Biologie is TC 1 h plus CS 2 h; Logică has 12 TC CS plus four starred CS-fix items (left out); Muzică and Educație vizuală are 0,5 h on the theoretical and technological tracks.
- Limitations: Limba modernă 1 records the English CS wording only; the French/Spanish/Italian section of annex 24 words several CS differently (per-language split is open work). For the cult programmes and the language programmes, content domains and concept links were not re-checked against the annex tables. Learning-activity examples are omitted everywhere.
- Still open: OMEC 3716/2026 volumes 1 and 3, approved Română IX, Fizică, EFS, Matematică X–XII, Chimie X, Geografie X–XII, TIC X–XII, languages; the 36 remaining consultation drafts are unverified against approved text.

## Addendum 8: volume 2 of OMEC 3716/2026 and the mother-tongue annexes (same day)

Counts after this step: 133 programmes (86 `official`, 32 `draft-consultation`, 15 `outline`), 134 lessons; 51 programmes are `verified: text`. Source: the seven volumes of the Monitorul Oficial nr. 410 bis (Anexele 1-321 to OMEC 3716/2026), read as plain text from the edupedu copy; rocnee.eu stayed unreachable.
- Read verbatim (CG and CS): Matematică XI-XII for five more profiles (annexes 34-38, applicable from 2028-2029 per the presentation note), Matematică aplicată în arhitectură IX-XII (39), TIC X-XII (41-43), and class IX mother tongues: bulgară, germană, neogreacă, poloneză (annex 30 is the correct file), rusă, italiană, sârbă, slovacă, cehă.
- `structure` only: croată (27), ucraineană (13), turcă (16A), rromani (17), maghiară (5B); content items are the project's condensation, and the Ukrainian CS numbering of CG 1 was restored by order because the extraction lost the digits.
- Not built: annex 40, annex 44, intensive modern languages (214-216), specialised music and art annexes, other Hungarian and Ukrainian profiles, Slovak 18A-19A, about 250 theology and arts annexes outside the common trunk.
- Signing date of OMEC 3716/2026 not found; hours missing for several minority languages.
- Lessons in Russian, Serbian, Slovak, Czech and the other minority languages need native-speaker review.

## Addendum 9: consultation drafts replaced by approved texts (same day)

Counts: 135 programmes (112 `official`, 8 `draft-consultation`, 15 `outline`), 134 lessons; 86 programmes are `verified: text`.
- Class IX and upper secondary from OMEC 6930/2025: Română IX (3 h, from the OCR of the 19-page Monitorul Oficial 141 bis/24.II.2026 file, diacritics restored by hand), Fizică IX (30.4), Geografie X–XII (36), Chimie X (4), Religie ortodoxă X–XII (12), Matematică X (3) and the real-profile Matematică XI–XII (28), Dezvoltare personală X–XII (23).
- Lower secondary from annex 2 to OMEN 3393/28.02.2017 (copies from school-inspectorate sites and an archive; edu.ro hosts only the order): Română, Matematică, Istorie, Fizică, Informatică, Muzică, Educație socială, Educație plastică. Fizică VII and Informatică V are `structure` only. The 2017 texts may have been replaced since.
- Still drafts: Română X (no approved version exists; read in full from the 21 May 2026 project), Educație fizică IX–X and VI, Chimie VII–VIII, Geografie VI–VII (no approved text found).
- Not built: Matematică mate-info (annex 27), Chimie XI–XII, Fizică/Biologie/Informatică X–XII, remaining lower-secondary and primary disciplines, intensive modern languages.
- Content items are mostly the project's condensation; concept-to-CS links remain the project's layer. Copies are not compared with the paper edition or with rocnee.eu.

## Addendum 10: fourth wave (same day): remaining annexes, primary and lower secondary

Counts: 211 programmes (189 `official`, 9 `draft-consultation`, 12 `outline`, 1 `superseded`), 189 lessons; 184 programmes are `verified: text`.
- OMEC 6930/2025 (87 annexes, edupedu copy of MO 4 bis): Matematică for the mate-info, science, military and other profiles (IX–XII), Fizică IX profiles, Chimie CS for four profiles (IX–XII), Informatică CS, Istorie CS, Latină, Educație muzicală and vizuală X. Chimie XII and Informatică have damaged formulas in the text layer (items with formulas truncated or approximated); Chimie domain boundaries may be off by one item at table edges.
- OMEC 3716/2026 (MO 410 bis, seven volumes): Limba modernă intensiv IX (annex 214 contradicts itself on hours; 4 h recorded), Gramatică aplicată maghiară and germană, Educație muzicală CS XI–XII.
- Primary (OMEN 3418/2013 and 5003/2014 via edums.ro and other copies): 18 programmes rebuilt verbatim and Română III, Muzică CP–IV added. Muzică CP–II is `structure` (three-column PDF; some CS assigned manually).
- Lower secondary (OMEN 3393/2017, school-inspectorate copies): Istorie V, Dezvoltare personală V–VIII, Educație socială V–VIII, Educație tehnologică V–VIII, Educație fizică V–VIII, Informatică V–VIII, Muzică and Educație plastică VII–VIII, Geografie V–VIII (draft; copy has no order number).
- Regression found and fixed: a late write by a builder script left Chimie IX, Fizică IX, Informatică IX and Română IX at a lower verification level (and Chimie IX schema-invalid). Re-run from the approved-text scripts; TIC IX rebuilt from annex 22. `lcl-other-ix` marked `superseded`. Lesson: parallel builders must not re-execute shared scripts.
- Not built: Religie X–XII for 12 cults (layout differs per cult), modern languages X–XII, Biologie V–VIII (copy unreachable), Chimie VII–VIII (project copy only), Educație vizuală XI–XII, Dezvoltare personală, Religie and Sănătate for primary, Sănătate/Economie/Antreprenoriat for lower secondary, Limba modernă V–VIII, and annexes outside the registry (technological track, pedagogical profile, sport, military training, theology).
- All lessons remain AI-drafted and unreviewed; minority-language, modern-language and religion lessons need native or authorised review. Copies are not compared with the paper edition or rocnee.eu.

## Addendum 11: fifth wave (same day): religions X-XII, modern languages, extra lessons

Counts: 267 programmes (241 `official`, 13 `draft-consultation`, 12 `outline`, 1 `superseded`), 373 lessons; 204 programmes are `verified: text`. Parallel builders were given strict rules (own scripts only, no shared scripts), and no regression like the one in Addendum 10 recurred.
- Religie X–XII for twelve cults (OMEC 6930/2025): 36 programmes, `verified: structure` only (CS read from the text layer, CG taken from each cult's class IX programme, content items reconstructed from page coordinates; the domain-item pairing may be wrong for the Muslim, Reformed and Old-Rite programmes). Romano-Catholic in Hungarian (annex 17) not built. Lessons are neutral and need review by a person authorised by each cult.
- Modern languages (annexes 24, 26, 64): French, Spanish, Italian, Limba modernă 2 and military English IX-XII, `verified: text`. Annex 89 (German, Russian, Japanese) is organised by levels A1-B2 rather than by grade and was not forced into per-grade programmes; annex 87 is not music but theoretical sports training.
- Lower secondary (2017 copies): Limba modernă 2 V-VIII, Religie Reformed V-VIII (official), Religie Orthodox V-VIII (`draft-consultation`: the definitive-teacher exam of 2026 quotes a CS wording that differs from the project text, so the approved text is not what was read). Third-party copies; not compared with Monitorul Oficial.
- Lessons: 40 new Matematică lessons (three per programme from primary to XII, numeric steps checked with sympy) and 94 in Română, Fizică, Chimie, Biologie, Informatică, Istorie, Geografie, Dezvoltare personală and Logică. Facts in history, biology and chemistry come from general knowledge and were not checked against textbooks. Nine distractors without feedback were repaired after integration.
- Still missing: Biologie V-VIII approved text, Chimie VII-VIII and Geografie V-VIII approved editions, Limba modernă 1 V-VIII, Economie, Antreprenoriat, Sănătate (only the 2004 programme exists), Dezvoltare personală and Religie for primary, languages X-XII, annexes outside the registry.

## Addendum 12: sixth wave (same day): vocational arts, minority languages

Counts: 504 programmes (480 `official`, 13 `draft-consultation`, 10 `outline`, 1 `superseded`), 610 lessons, 35 disciplines in the registry; 435 programmes are `verified: text`.
- Vocational arts (OMEC 3716/2026, annexes 246-321 except 247 and 285-288): 233 per-grade programmes in five new registry codes (`ins`, `tmz`, `dan`, `tea`, `crr`), area `arte`. 225 are `verified: text`; eight are `structure` because a CG text could not be extracted. Content domains and items are extracted by script from two-column tables and may be truncated at 170 characters; hours are present only for some dance, theatre and 281 annexes. The lessons ask about the structure of the programme, not subject content; each discipline needs a specialist teacher. Annexes 247 and 285-288 (opera studio, choir, orchestra, folk and pop ensembles) were not parsed.
- Minority languages: Romanian for Hungarian-language schools III-IV (OMEN 5003/2014), Hungarian mother tongue III-IV, History and traditions of the Polish minority VI-VII (OMEN 3393/2017). Several Hungarian CS lines were repaired by hand where the extraction cut or merged them; copies from edums.ro and a school-inspectorate site, not compared with Monitorul Oficial.
- Not obtainable: the 21 May 2026 consultation projects (Fizică, Biologie, Istorie, Psihologie, Sociologie, Filosofie, Economie, Română XI-XII, languages) exist only on rocnee.eu, which stays unreachable; edupedu links to rocnee.eu and its guessed copies return 404. No programme was written from memory: Psihologie, Sociologie, Filosofie, Economie, Antreprenoriat, Sănătate, rel-other-iii, prf-other-ix, lmt-minoritati-v remain outlines.
- Registry and counts: spec 11 and `curriculum/README.md` regenerated for 35 disciplines. Vocational-arts lessons are structural drafts and must not be counted as teaching content.

## Addendum 13: consultation annexes of 21 May 2026 (PDFs obtained)

- The 209 PDFs of the CNCE consultation of 21 May 2026 were fetched through the user's browser (rocnee.eu is not reachable from the sandbox) and read with `pdftotext -layout`.
- 53 programmes were added as `draft-consultation` with `verified: text`: Română X–XII (TC, CS științe sociale, CS filologie), Literatură universală XI–XII, Fizică X–XII (TC and five CS variants), Biologie X–XII, Istorie X–XII, Psihologie, Sociologie, Filosofie, Economie, Studii sociale, Limba modernă 1 and 2 (X) and Limba turcă maternă X–XII; each with one AI-drafted, unreviewed lesson.
- Findings: the annex file names can mislead (annexes 077 and 078 are Istorie X, not Matematică-informatică and Științe sociale); annex 157 has two different CS tables; Literatura universală has no registry code and sits under `rom`; the consultation texts are projects, not approved texts, and the approved versions may differ.
- Not extracted: examples of learning activities, methodological suggestions, per-language grammar annexes of 158/159, Biologie XI–XII hours beyond the 1-hour column, and the other ~170 annexes (pedagogic, technological, arts, minority languages).

## Addendum 14: the remaining consultation annexes (002–176)

- 191 further `draft-consultation` programmes (`verified: text`) were built from the same 209 PDFs: profil pedagogic (annexes 002–068, new registry code `ped`), filiera tehnologică clasa X (092–115, code `prf`), Hungarian/German pedagogic CS and German mother tongue (116–134), Serbian, Czech, Slovak, Ukrainian and Romani mother tongues (135–152), Bulgarian, Neo-Greek and Hebrew (154–156), bilingual classes IX (160–163), ȘTIAM (165–168), choreography (169–170) and Romanian for minorities (174–176); one AI-drafted lesson each, mostly in Romanian.
- Modelling choices to review: the technological annexes have modules and learning-outcome units instead of CG/CS (units are mapped to CG, modules to CS); the German TC+CS annexes use four domains as CG and the CG n.m areas as CS; Literatura universală sits under `rom`; ȘTIAM for humanities sits under `stn` (defined as primary: needs its own code); the original-language copies (B) of bilingual annexes were not read.
- Known gaps: hours per week missing where the extraction did not find them (some pedagogic annexes state 1 hour), content titles cut at ~170 characters, some tables extracted imperfectly (e.g. Ucraineană studiul limbii XI has 15 items), no learning-activity examples or methodological notes. All lessons are unreviewed AI drafts; consultation texts are projects and not compared with approved versions.

## Addendum 15: gap-filling after the consultation annexes

- Hours per week were added to 15 consultation drafts where the annex states them; 61 remain without hours (annexes give none, an interval, or refer to the Romanian-language hours). Nothing was guessed.
  (Resolved in Addendum 26.)
- New registry code `stia` (ȘTIAM); the 8 ȘTIAM programmes and lessons were moved from `stn`/`ped` to it. The schema allows 2–4 letters only.
- 23 further official programmes: Studio de operă XI–XII and the choir, orchestra, folk and pop ensembles IX–XII (annexes 247, 285–288, 18 programmes); Limba modernă germană/rusă/japoneză by CEFR levels A1–B2 (annex 89, one programme, `ro-lmo-g89-ix-xii`; the level-to-grade mapping is not modelled); Religie romano-catolică in Hungarian IX–XII (annex 17, 4 programmes; class XII lacks CS 2.2 in the published text).
- Still not built because the text is not on disk: Chimie VII–VIII and Geografie V–VIII approved editions, Limba modernă 1 V–VIII, Dezvoltare personală and Religie for primary, Educația civică III–IV.
- A teacher-review pack (`tools/gen/mk_review_pack.py`, output outside the repo) lists every lesson with a reviewer checklist and an empty comparison table against the approved text.

## Addendum 16: sources found on the web for the last gaps

- 22 official programmes added or upgraded from approved annexes found online: Biologie V–VIII and Chimie/Geografie (OMEN 3393/2017 annex copies), Educația civică III–IV (OMEN 5003/2014), Limba modernă 1 V–VIII (OMEN 3393/2017), Dezvoltare personală CP–II (OMEN 3418/2013), Educație pentru sănătate (OMEC 4496/2004; objectives modelled as CG/CS, current validity unchecked). Two drafts replace outlines: Religie ortodox III (2014 project, blank order number) and Limba maghiară maternă V (2017 project).
- All copies come from school-inspectorate, ministry-hosted or teacher sites, not from the Monitorul Oficial; later orders may have replaced them. Content tables of Chimie and Civică were transcribed by hand.
- Outlines left (5): psi-tc-ix and soz-tc-xi (the real programmes are X TC and XI CS, already built), eco-gimnaziu-viii, ant-gimnaziu-viii, prf-other-ix (no source found). Still without a source: Dezvoltare personală III–IV, Religie I–II and Hungarian Roman-Catholic CP–II.

### Addendum 17 (v1.9)

Primary Religie added from copies found after the user's request to look for alternatives: Orthodox CP–II (publisher's guide, Corint; annex 2 to OMEN 3418/2013), Orthodox IV (2014 draft, as class III), Reformed CP–IV (church site krek.ro; annexes of OMEN 3418/2013 and 5001/2014). None of the copies was compared with the Monitorul Oficial. Hours per week were filled for 42 arts programmes from the tables of the OMEC 3716/2026 annexes; 241 programmes still have none. Five outlines (psi-tc-ix, soz-tc-xi, eco-gimnaziu-viii, ant-gimnaziu-viii, prf-other-ix) found no source; the first two probably name grades that do not exist. Still without a source: Religie for the musulman, Romano-Catholic (HU and RO), baptist, pentecostal, adventist, Greek-Catholic, unitarian, evangelical and Ukrainian-Orthodox cults at primary level (portal doc 197878 holds the musulman text but has not been built). Totals: 792 programmes (532 official, 254 consultation drafts, 5 outlines, 1 superseded), 895 lessons.

### Addendum 18 (v2.0)

Added Religie cultul romano-catolic de limba maghiară CP–II (copy from the Oradea diocese site, annex 2 to OMEN 3418/2013) and promoted Religie ortodoxă III–IV to official from annex 3 to OMEN 5001/2014 (copy from e-religie.ro); neither copy was compared with the Monitorul Oficial. Hours per week were filled for 34 more music/theatre programmes from the cadre plans (Annexes 10, 14, 15 to OMEC 4350/2025) and for 4 others; about 200 programmes still have none (instrument/canto rows and theory/harmony rows are ambiguous in the plan; minority-language programmes say only "same hours as Romanian"). Totals: 795 programmes (537 official, 252 consultation drafts, 5 outlines, 1 superseded), 898 lessons. Still without a source: primary Religie for the musulman, baptist, pentecostal, adventist, Greek-Catholic, unitarian, evangelical, Christian-after-the-Gospel, Ukrainian-Orthodox and Romano-Catholic (Romanian) cults and RC-HU III–IV.

### Addendum 19 (v2.1)

With the rocnee.eu PDFs 'OMEN 3418_RELIGII.pdf', 'OMEN 5001_RELIGII.pdf' and the OMEN 5676/2017 annexes (supplied by the user from his browser), primary Religie (CP–IV) was built for the adventist, baptist, evangelical CA, Christian-after-the-Gospel, Greek-Catholic, Ukrainian-Orthodox, Old-Rite Orthodox, Pentecostal, Unitarian, Romano-Catholic (Romanian) and Muslim cults, and RC-HU III–IV (57 programmes in this round, all official, texts read in full). None of the copies was compared with the Monitorul Oficial; in the printed Monitorul Oficial 51 bis/2018 text of the Muslim annexes, 7 specific-competence wordings had missing letters: those of CP–II were checked against the ministry file, those of III–IV were reconstructed from context. Bilingual tables (Unitarian, RC-HU, Ukrainian-Orthodox) were transcribed from the Romanian-language part only. Hours per week: 22 more `ped-cs-*` programmes from annexes 17–21 to OMEC 4350/2025 and art. 3 of OMEC 6932/2025; about 180 programmes still lack them (ambiguous plan rows; minority-language 'same hours as Romanian' rows that differ across plans). Totals: 852 programmes (594 official, 252 consultation drafts, 5 outlines, 1 superseded), 955 lessons. All new lessons are unreviewed AI drafts; for Religie, review authorised by each cult is needed.

### Addendum 20 (v2.2)

Religie V–VIII (OMEN 3393/2017, Annex 2; 'RELIGII MINORITĂȚI' file from rocnee.eu, supplied by the user from his browser) was built for the adventist, baptist, Christian-after-the-Gospel, evangelical CA, Greek-Catholic, Muslim, Old-Rite Orthodox, Ukrainian-Orthodox, Pentecostal, Romano-Catholic (RO and HU) and Unitarian cults: 48 programmes, all official, text read in full, topic titles abridged (cut before parentheses and at about 170 characters), bilingual tables transcribed from the Romanian part only. Not compared with the Monitorul Oficial. Manual corrections: the fourth domain of the Greek-Catholic VI–VIII, the topics of the Muslim programmes and the first topic of Ukrainian-Orthodox VII were reconstituted by hand; in the Muslim VII programme competence 1.3 is printed '1.2.' in the source. A second set of PDFs (e-religie.ro Orthodox CP–VIII, krek.ro Reformed V–VIII, two optional disciplines of December 2025) was collected but not yet used. Totals: 900 programmes (642 official, 252 consultation drafts, 5 outlines, 1 superseded), 1003 lessons. Still missing: hours per week for about 180 programmes, sources for the 5 outlines, the Monitorul Oficial PDFs of OMEN 5003/2014 and 5001/2014, and the programme 'Pregătiți pentru viață'.

### Addendum 21 (v2.3)

Four programmes of the optional disciplines approved in December 2025 were built (draft-consultation, order number blank in the source copy from edupedu.ro): 'Educație pentru viață: Alege! Acționează! Inspiră!' V–VII (`dpc`) and 'Elemente de educație media digitală' VI (`emd`, new discipline code). The Orthodox primary programmes CP–II now cite the e-religie.ro ministry copy; the contents are identical to the earlier reading from the Corint guide. Neither copy was compared with the Monitorul Oficial. A second set of PDFs (the programme 'Pregătiți pentru viață' 0–VIII from lifelearning.ro, which was not compared with portal document 197292; cadre plans OMENCS 3590/2016, OMEC 6932/2025, OMEC 3722/2026, OMEC 4444/2025) was collected but not processed. Totals: 904 programmes (642 official, 256 consultation drafts, 5 outlines, 1 superseded), 1007 lessons, 38 disciplines.

### Addendum 22 (v2.4)

The programme 'Pregătiți pentru viață' (CP–VIII; OMEN 5863/28.12.2017, Annexes 2 and 3) was built as nine official programmes of the new discipline `ppv`, from a copy on lifelearning.ro that was not compared with the Monitorul Oficial; competence 2.2 is absent from the class III text as in the source. Hours per week were filled for 6 more programmes (Latin XI–XII, military English IX–XII) from annexes 5 and 16 to OMEC 4350/2025. About 175 programmes still lack hours: the minority-language programmes say 'the same hours as Romanian', and the Romanian row differs between plans. Totals: 913 programmes (651 official, 256 consultation drafts, 5 outlines, 1 superseded), 1016 lessons, 39 disciplines.

### Addendum 23 (v2.5)

Decisions taken by the maintainer's delegate after the user asked for "the best decision": (1) the five remaining outline programmes (`psi-tc-ix`, `soz-tc-xi`, `eco-gimnaziu-viii`, `ant-gimnaziu-viii`, `prf-other-ix`) and their five AI-drafted seed lessons were **removed**: no source text exists for any of them (Psychology and Sociology trunchi comun exist only for class X in the 2026 consultation set; no official MEN programme exists for Economics or Entrepreneurship in class VIII; `prf-other-ix` was a generic placeholder), and an unsourced outline gives learners nothing. Copies are kept outside the repository by the maintainer's session only; git history is not available (no repository yet), so they can be recreated from this note if a source appears. (2) Hours per week of the minority-language programmes (`lmt-*`, `rmm-tc-*`) are **not guessed**: the rule is "the same hours as Romanian", and the Romanian row differs between plans (3/3/2/2, 3+1, 1/1/2/2, 2/2/2/2), so any single number could be wrong. Totals: 908 programmes (651 official, 256 consultation drafts, 1 superseded), 1011 lessons, 39 disciplines.

### Addendum 24 (v2.6)

Hours per week were resolved for 111 more programmes by documented rules: 99 instrument programmes (`ins-cs`, annexes 248–273, 320, 321) got **3 hours**, the *instrument principal* row of the music cadre plan (Annex 10 to OMEC 4350/2025) and of each annex's time-budget table. **Assumption:** the annexes cover several roles (principal 3 h, secondary 2 h, optional 1 h) and the principal-instrument value was chosen; each `verification_note` states this. Twelve music-theory programmes (annexes 274, 275: 2 h; 276: 3 h) use the hours stated in each annex's introduction for the section it names. 59 programmes still lack hours (counted from the files): 34 `lmt-*` and 12 `rmm-tc-*` (the minority-language plan row is unclear or OMEN 3371/2013 is not on disk), 3 `rom-primar-*`, 2 `stia-cs-*`, 4 `san-*`, 2 `tmz-*` (hours differ between sections), `lcl-other`, `lmo-g89`.

### Addendum 25 (v2.7)

`rom-primar-cp/-i/-ii` now have hours per week (5, 7, 6) from the row 'Limba și literatura română' (footnote 1: Comunicare în limba română in CP–II, trunchi comun) of Annex 1 to OMEN 3371/12.03.2013 (MO 192/2013), plan for teaching in Romanian; PDF from isj.educv.ro (`Planul cadru ciclul achizitiilor fundamentale.pdf`), order text from edums.ro. 56 programmes still lack hours: 34 `lmt-*` and 12 `rmm-tc-*` (liceu: the minority-language plan row is unclear), 4 `san-*`, 2 `stia-cs-*` (annexes 17 and 18 differ), 2 `tmz-*` (hours differ between sections), `lcl-other`, `lmo-g89`.

### Addendum 26 (v2.8)

The last 56 programmes without hours per week were resolved by interpretation, delegated to the maintainer's assistant ("interpret all the plans in the best way"). **Every programme now carries `hours_per_week`; each `verification_note` says which rule was used. These are interpretations, not values printed in the programmes, and none was compared with the Monitorul Oficial page images.**

- **Minority mother tongues and Romanian for minorities (46 programmes: 34 `lmt-*`, 12 `rmm-tc-*`).** Source: the 23 cadre plans of OMEC 6932/2025 (Monitorul Oficial 5 bis/8.I.2026, Anexa 1, plans 1.1–1.23; PDF from edupedu, in `pdf-lipsa-2.zip`). In every plan the trunchi comun rows 'Limba și literatura română' and 'Limba și literatura maternă' have **3/3/2/2** hours in classes IX–XII; the Czech programme text says the discipline has the same hours as Romanian, and the Neogreek text states 3, 3, 2, 2 plus 2 hours CS for filologie. Rules: TC-only programmes take 3/3/2/2; TC+CS programmes take **TC + CS of the filologie profile** (plan 1.4: CS 2/2/2/2, so 5/5/4/4), matching the sums already recorded for `rom-cs-filologie-*`; `rmm-tc-cs-stsoc-175` takes TC + CS of plan 1.3 (CS 1/1/2/2, so 4/4/4/4), matching `rom-cs-stsoc-*`; Ukrainian pedagogic programmes take TC + CS of plans 1.15 (preschool) and 1.16 (primary). **Caveat:** other profiles of a TC+CS programme have the TC hours only; one figure per programme cannot show both.
- **`lmo-g89-ix-xii`:** the programme is organised by CEFR level, not class; 2/2/2/2 is the L1 trunchi comun row. L2 has 1 hour, L3 has no TC allocation.
- **`tmz-cs-armonie-278-xi/-xii`:** 2 hours (Teorie–solfegiu–dicteu section, the only one where Armonie runs in all four classes, as for IX–X); instrumental sections have 1 hour in XI–XII.
- **`stia-cs-timpuriu-primar-167-xi/-xii`:** 1 hour (stated in the programme text and in the pedagogic plans).
- **`lcl-other-ix`:** 1 hour from plan 1.4 (the programme itself is a superseded outline).
- **`san-*` (4 programmes): assumption, not a source value.** The 2004 optional leaves the number of hours to the teacher; 1 hour per week was used as the usual allocation of a one-year optional.

Result: 908 programmes, all with hours per week; validator, selftest and `reuse lint` pass. Remaining open points are unchanged: Monitorul Oficial copies of the Religie orders, specialist review of all lessons, the level-to-class mapping of annex 89.

### Addendum 27 (v2.9): third adversarial pass, repaired in the same release

Method: two new independent audit scripts (not part of the validator) checked every programme and every lesson for text defects, stale notes, contradictions, placeholders, duplicate or unanswerable questions, concept-graph integrity, documentation drift and broken links. Findings and repairs:

| # | Severity | Finding | Repair |
|---|---|---|---|
| 1 | High | Five official programmes (`ins-cs-canto-clasic-271-ix/x/xi/xii` CG.1, `dan-cs-dans-clasic-291-x` CG.3) carried the literal placeholder 'textul nu a fost extras din anexă' as a competence; two dance programmes also had CS 1 text leaked into CG.1 | Wording read from annexes 271 and 291 of the Monitorul Oficial text on disk; leak removed; `verified` raised from structure to text for those five |
| 2 | High | 456+278 = 734 'Din ce domeniu face parte elementul…' steps (250 arts, dance and music lessons) were built from table fragments: cut mid-sentence, merged cells, unbalanced brackets, one-word items; nine lessons had two identical option texts, one of them marked correct | Every such step replaced by a question built from verbatim programme text: which general competence a given specific competence belongs to (`cg-confundata` misconception); no lesson of that kind remains |
| 3 | Medium | Three music lessons repeated the same question in steps s2 and s4 | s4 rewritten in each |
| 4 | Medium | 76 verification notes still said 'hours not stated / field omitted' although hours were now filled; one note contradicted itself | Stale sentences removed |
| 5 | Medium | 19 source URLs contained spaces or `#U0103`-style codes left by unzipping a Windows archive | Decoded and percent-encoded (best reconstruction: rocnee.eu stays unreachable, not re-fetched) |
| 6 | Medium | README (EN/RO), the site generator and `curriculum/README.md` still said '472 official read verbatim', 'every other discipline is an outline' | Replaced by counts computed from the files: 604 official and 254 draft programmes at text level, 47 and 2 at structure level; no outline remains |
| 7 | Low | 24 files with cedilla letters (ş ţ) in Romanian text; 41 hyphen-plus-space line-break artefacts ('într- o'); 24 leading dashes; 166 notes with double spaces; 15 files with trailing whitespace; one file without an SPDX header; the example lesson without SPDX header | Normalised (549 text values in programmes, 19 in lessons) |
| 8 | Low | 86 concepts shared a title with another concept of the same programme (36 programmes) | Later duplicates numbered '(2)', '(3)' |
| 9 | Low | Three CS began in lower case, one ended with a hyphen | Corrected |

Checked and found sound: all programme and lesson ids unique, ids match directories, no dangling concept prerequisites, no cycles, every CS served, hours within 0.5–12 and keyed to the programme's grades, no broken Markdown links, CI on `ubuntu-26.04`, REUSE compliant, validator and selftest pass (908 programmes, 1011 lessons).

**Not repaired, by nature:** (a) some CS and domain items still end in a comma, semicolon or colon or are cut at 170 characters because the printed source does so (list introductions, table cells); they are kept as printed. (b) The domain items extracted from tables (not the CS) can still contain merged table cells; they are no longer used in any question. (c) The 19 repaired URLs and every Religie copy are unverified against the live sites or the Monitorul Oficial. (d) All lessons are still AI drafts that need specialist review; arts lessons that now ask the CS→CG question are weak pedagogically and should be replaced by lessons written by a specialty teacher. (e) 47 official programmes remain at `verified: structure` for stated reasons (Religie copies, a consultation-era content table, minority-language class IX content items).

### Addendum 28 (v3.0): fourth adversarial pass

New angles this time: fidelity of every CG/CS against the source text on disk (459 programmes with a local copy of their annex), arithmetic of every numeric step and of 237 equalities written in lesson prose, language/grade consistency of lessons, primary hours against the cadre plan, provenance hosts, duplicated texts, schema/validator coverage, secrets and e-mail addresses, HTML structure of the site.

| # | Severity | Finding | Repair |
|---|---|---|---|
| 1 | High | Three more official programmes kept the literal placeholder 'Competența generală N (textul nu a fost extras din anexă)': `tea-cs-artele-spectacolului-311-xi` (CG.1), `-311-xii` (CG.5), `tea-cs-euritmie-315-x` (CG.1); the same string was copied into seven lessons (including the four canto lessons repaired in v2.9) | Wording taken from annexes 311 and 315 of the Monitorul Oficial text; lessons updated; the three programmes raised to `verified: text` |
| 2 | High | The validator did not reject two options of a choice step with the same text (the defect found in v2.9 passed all earlier checks) | New rule and negative fixture `invalid-duplicate-option-text` (spec 04 §9); 20 negative tests; no lesson breaks the rule |
| 3 | Medium | 29 specific competences (plus their repeats) in consultation programmes (Filosofie XI, pedagogic CS, practice, inclusive education) had absorbed the learning-activity examples and the start of the next CS (up to 2176 characters) | Cut back to the competence sentence (list in each `verification_note`) |
| 4 | Medium | `ped-cs-managementul-conflictelor-052-xi` CG.3 contained its sentence twice | De-duplicated |
| 5 | Low | `mus-primar-*` notes said the hours were unverified | Checked against Annex 1 to OMEN 3371/2013: CP 2, I 2, II 2, III 1, IV 1; notes updated. All other primary hours (arv, efs, dpc, mat, mem, rom) also agree with that plan |

Checked and found sound: all 485 numeric answers equal their sympy value; the 13 apparent arithmetic mismatches in lesson prose were all truncated matches of longer correct expressions; lesson language and grade match their programme; no secrets or stray e-mail addresses; site HTML well formed, no broken anchors, correct `lang`; every provenance host is disclosed in the verification note; identical CS sets across programmes are shared texts (same annex used for several classes or profiles).

**Still not repaired:** the technological programmes `prf-cs-*` model the *modules* of the consultation annexes as CS (by design, noted in each programme), so a CS-level comparison with the source does not apply; all lessons remain unreviewed AI drafts; Religie and other mirror copies are not compared with the Monitorul Oficial; the 44 programmes at `verified: structure` stay there for the reasons in their notes.

## Addendum 29 — fifth adversarial pass (v3.1)

| Check | Result | Action |
|---|---|---|
| Fidelity of CG/CS against 638 source texts | about 95 % found verbatim; the rest explained by multi-column PDFs (EFS, Religie), project prefixes or by-design modules | none needed |
| Class I religion CS 1.1 (baptist, CDE) | source variants differ by PDF line wraps; no confirmed deviation | left unchanged, kept at `verified: structure` |
| Missing diacritics in Romanian text (frequency-ratio scan) | 101 clear cases in 69 files (e.g. `functie`, `exercitii`, `educational`, `catre`) | restored; two misconception ids reverted to ASCII to satisfy the id pattern |
| Validator / selftest / reuse lint | 908 programmes, 1011 lessons OK; selftest 0 FAIL; REUSE compliant | — |

Not repairable by nature: all lessons are unreviewed AI drafts; Religie copies are not compared with Monitorul Oficial; 44 official programmes remain `verified: structure`; some words without diacritics remain where the source PDFs themselves omit them (instrument-repertoire lists).

## Addendum 30 — sixth adversarial pass (v3.2)

| Check | Result | Action |
|---|---|---|
| Mojibake, cedilla letters, zero-width/NBSP, tabs, CRLF, missing final newline | none (apparent "mojibake" hits were capital `Â` in `CÂNTEC`) | none |
| Duplicate lesson ids | only fixtures (valid/invalid copies, by design) | none |
| PDF dot-leader artefacts (`. . . .`) in CS items and titles | 10 programme files (prf-cs-*) | removed, double spaces collapsed |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

Unchanged limits: lessons are unreviewed AI drafts; Religie copies not compared with Monitorul Oficial; 44 programmes at `verified: structure`.

## Addendum 31 — seventh adversarial pass (v3.3)

| Check | Result | Action |
|---|---|---|
| Position of the correct option in single-answer `choice` steps | **66 % were option "a"** (ped 187/187, lmo 70/72, mat 64/68): answer guessable without knowing the subject | 1355 steps in 846 lessons reordered deterministically (hash of lesson id + step id); option ids reassigned a, b, c in new order; verified that option text, feedback, misconception tags and the correct text are unchanged. New distribution: a 808, b 852, c 492 (c is rarer only because 656 steps have two options) |
| Correct option is the unique longest | 50 % (expected ~35–40 %) | not changed; lessons need human review of distractor length |
| Identical prompts across Religie confessions (34 copies of the parabolă lesson) | by design (mirrored curricula) | none |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

Backup of the pre-shuffle content: not shipped.

## Addendum 32 — eighth adversarial pass (v3.4)

| Check | Result | Action |
|---|---|---|
| Placeholders (`TODO`, `{x}`, `None`, `??`) outside LaTeX | none | — |
| Unbalanced brackets/quotes in lesson prose | 80 lesson titles `Structura programei: <instrument> (…` cut mid-parenthesis by a length limit; 1 lesson with „…“ mixed quote styles | titles rewritten as `Structura programei: <discipline>, clasa <N>`; closing quote normalised to ” |
| Unbalanced brackets in programme items (1576) | artefact of splitting source items on `;`/`,` inside parentheses | **not repaired**: rejoining would alter the item structure of the sources; documented |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

## Addendum 33 — ninth adversarial pass (v3.5)

| Check | Result | Action |
|---|---|---|
| Counts in README/README.ro/site vs real data (908 programmes, 1011 lessons, 39 disciplines) | consistent | none |
| Internal Markdown links | 0 broken | none |
| Correct option more than 1.5x longer than every distractor | 261 of 1496 choice steps with 3+ options (17 %) | not auto-repairable (distractors need subject knowledge); **new validator warning** + spec 04 §4.7 note, so reviewers see each case; the warnings are listed by `validate.py` |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

## Addendum 34 — tenth adversarial pass (v3.6)

| Check | Result | Action |
|---|---|---|
| All tool scripts compile; `pack.py --selftest`, `check_dco.py --selftest` | ALL OK | none |
| Dependency pins (`tools/requirements.txt`) vs installed versions | consistent | none |
| Stray build artefacts (`__pycache__`, `*.pyc`, backups) in the tree | `__pycache__` directories in tools/ (ignored by `.gitignore`, but present in the archive) | removed |
| `engine/` and `apps/` | README only; no code to audit | — |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

This pass found no content defect; the open limits listed in Addenda 29–33 stand.

## Addendum 35 — eleventh adversarial pass (v3.7)

Addendum 33 called the 261 "correct option much longer than every distractor" steps not auto-repairable. They were repaired by rewriting the distractors by hand in batches.

| Check | Result | Action |
|---|---|---|
| Choice steps where the correct option is more than 1.5x longer than every distractor | 261 | 500 distractor texts lengthened and made more plausible, in 215 lessons; ids, order, correct answers, feedback and misconception tags unchanged (verified against a pre-change copy); one feedback typo ("Ploaca") corrected. Warnings: 261 → 10 |
| The 10 that remain | 3 dance and 2 theatre steps ask for a competență generală, and 5 Religie (evangelic) steps ask for a domain title: every option is an authentic source text, so lengths cannot be edited | documented, left as warnings |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

Distractor wording is AI-authored and, like all lessons, awaits teacher review.

## Addendum 36 — twelfth adversarial pass (v3.8)

| Check | Result | Action |
|---|---|---|
| Programme content items with unbalanced parentheses (previously "not repaired", Addendum 32) | 699 items in 225 programmes (153 official, 72 consultation drafts); fragments of multi-column tables or cuts at 170 characters; rejoining by script would invent text | **new validator warning** per item + note in `curriculum/README.md`, so a reviewer sees each one; text left as extracted |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

## Addendum 37 — thirteenth adversarial pass (v3.9)

| Check | Result | Action |
|---|---|---|
| Factual read of 54 sampled `explain` steps (physics, chemistry, biology, maths, history, geography, music, computing) | all correct, including formulas (Δ**U**=Q−L, 2^n−2 usable hosts, cosine rule, photoelectric threshold, RLC resonance), dates (1914–18, 1939–45, 101–106, 1859, 2004/2007/2013) and Everest 8849 m | none |
| Ambiguous wording "Moldova, după domnia lui Bogdan I" | imprecise (Bogdan I founded the state) | now "în jurul lui Bogdan I", parallel to Basarab I |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

A sample is not a proof: a full subject-matter review by teachers is still required before any lesson is released.

## Addendum 38 — fourteenth adversarial pass (v3.10)

| Check | Result | Action |
|---|---|---|
| Factual read of the explanations of **all** physics (36), chemistry (32) and biology (19) lessons and of one lesson per distinct maths text | no error in formulas, definitions or constants | one imprecise citation fixed: the equilibrium conditions of a rigid body were attributed to "teorema lui Varignon" (that theorem concerns the moment of the resultant); now "condițiile de echilibru ale solidului rigid" |
| Lessons without any explain step | 1 (`ro-bio-xi-codul-genetic-001`: its categorise step asked "transcriere sau traducere?" before any definition) | explain step added before the categorise step (ids renumbered s1–s5) |
| Wrong misconception tag | same lesson: option "3" (a division slip) was tagged `gena-proteina-direct` (ADN → protein without ARN) | tag and misconception replaced by `codon-nucleotide` |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

Open: a general check that every misconception tag matches its option cannot be automated; it is part of the teacher review. Other disciplines (history, geography, languages, arts, religion) were sampled (Addendum 37), not read in full.

## Addendum 39 — fifteenth adversarial pass (v3.11)

| Check | Result | Action |
|---|---|---|
| Factual read of every distinct explanation in history, geography, social education, economics, logic, computing, science, health, Romanian, modern languages, music, visual arts, PE, personal development, maths (primary) and Religie (about 380 texts) | all dates, figures, definitions and attributions correct, apart from one anachronism | `ro-ist-x-revolutii-atlantice-001` said the Enlightenment inspired the English constitutional monarchy (1688 predates it); rewritten: ideas inspired the Atlantic revolutions and the republic, "alongside" the English constitutional-monarchy model |
| Not read in full | pedagogy (`ped`, 187 lessons), instrument, vocational (`prf`), dance and theatre lessons: they restate programme structure (domains, CS) rather than subject facts | sampled only; teacher review required |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

## Addendum 40 — sixteenth adversarial pass (v3.12)

| Check | Result | Action |
|---|---|---|
| Misconception tags that do not fit the option they sit on (heuristic: no word shared between the misconception description and the option, its feedback, the prompt) | 2668 tagged options, 452 flagged; most flagged cases are generic but acceptable; about 40 were read as wrong (e.g. a "polite refusal" misconception on a Spanish daily-routine sentence, "treats water as a living thing" on "prădătorul", "confuses mole with gram" on 17 g/mol) | in 17 lessons the misconception description was rewritten to match its option; in 6 lessons the tag was removed from the option and the now-unused misconception dropped (34 tags handled, 19 descriptions rewritten) |
| The other flagged tags | generic descriptions (e.g. "confuză noțiunile de bază ale lecției", register, sources) that still fit | left; the heuristic cannot decide them, teacher review will |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

## Addendum 41 — seventeenth adversarial pass (v3.13)

| Check | Result | Action |
|---|---|---|
| Duplicate lesson ids, duplicate prompts inside a lesson, stray whitespace / TODO / "??" in prompts, options, explanations | 0 found | — |
| Same prompt in several lessons | 211 prompts; mostly generic, but 94 lessons share an identical step body with another (40 groups; e.g. 34 confessional "parabolă" lessons, chemistry tracks sn/matinfo/tehnologic, Latin numeral) | new validator warning "cloned lesson body" (54 warnings); documented in curriculum/README.md and spec/04. Not rewritten: new text would again be unreviewed AI drafting; needs teacher review per track |
| Validator / selftest | OK / 0 FAIL | — |

## Addendum 42 — eighteenth adversarial pass (v3.14)

| Check | Result | Action |
|---|---|---|
| Relative links in all .md files, stale version strings | 0 broken / 0 stale | — |
| Unbalanced `**` or `$`, missing prompts, minutes < steps, distractors without feedback | 0 found | — |
| Distractor feedback shorter than 15 characters | 49 of 2152 choice steps; 19 were uninformative ("Nu aici.", "Nu corespunde.") | rewritten to say why the option is wrong (geography, military English, phishing, loop condition); the other 30 are short but informative ("Sunt opt.", "Este membră.") and left |
| Short `on_correct` (239) | stylistic confirmations of the answer | left |
| Validator / reuse lint | OK / compliant | — |

## Addendum 43 — nineteenth adversarial pass (v3.15)

| Check | Result | Action |
|---|---|---|
| Second look at the 30 short distractor feedbacks kept in Addendum 42 | 4 were vague restatements ("Crește.", "Se modifică.", "Nu este polar.") in physics and geography | rewritten with the relation that makes the option wrong (Q = m·c·Δt, L = F·d, parallel resistors, Sahara is hot) |
| Remaining generic one-word feedbacks ("Sunt opt.", "Este membră.") | factually correct, informative enough | left |
| Validator / selftest / reuse lint | OK / 0 FAIL / compliant | — |

## Addendum 44 — twentieth adversarial pass, 15 parallel agents (v3.16)

All 1003 lessons were split into 15 disjoint groups and audited by 15 agents in parallel (facts, answer keys, misconception fit, feedback, typos and diacritics, bias, off-topic steps). Reports are kept in the agents' working notes; headline results:

| Group | Files checked / changed | Notable repairs |
|---|---|---|
| Religie (rel1, rel2) | 171 / 116 | 16 `teme` lessons with wrong s2 on_correct; unanswerable match; inaccurate 1054 description; unverifiable "from the programme" claims reworded |
| Instrumente (ins1, ins2) | 131 / 72 | ~195 informative distractor feedbacks; garbled extraction tails; CG-code reading step reworded |
| Pedagogie | 94 / 39 | invented law (Legea 1/1900) replaced by the 1864 law; Kolb wrongly presented; off-title steps replaced |
| Matematică | 66 / 23 | three wrong-answer traps that nobody could choose fixed; 11 misfit tags removed |
| Dans, arte vizuale | 66 / 64 | programme-text typos in 51 lessons; truncated options restored |
| Limbi minorități | 55 / 41 | vulgar word, non-function option, 2-option step, ambiguous prompt fixed |
| Teatru, etnografie | 66 / 66 | ~320 generic feedbacks replaced; tags fixed |
| Fizică, chimie | 68 / 42 | wrong term "solvatul"; comma-decimals in LaTeX; non-standalone prompts |
| Bio, geo, eco, psi | 45 / 33 | two off-topic final steps replaced; Delta "cel mai lung" softened |
| Informatică, logică, mem | 47 / 25 | wrong match value; unanswerable step; misfit tags |
| Istorie, soc, stia | 50 / ~48 | a date, diacritics, quotes, ~120 fixes |
| Limbi moderne, română | 60 / 38 | l2-rutina tags; on_correct claiming missing elements |
| Rest (prf, dpc, ppv, mus, rmm, ...) | 84 / 77 | mus-ix epoch order contradiction; off-topic hook |

Fixed by me afterwards: eco-xii-cost-oportunitate s4 `serves`; the two identical "Arta actorului" titles (309/319) now carry the programme number.

Remaining (not repairable without human reviewers): 33 confessional "parabolă" lessons and 8 "prez" lessons are generic clones; programme sub-point claims in Religie need cult review; foreign-language and Romani texts need native review; many instrument steps have 2 options; stia lessons XI/XII carry odd programme ids; all lessons remain unreviewed AI drafts.

## Addendum 45 — twenty-first adversarial pass, second wave of 15 agents (v3.17)

Wave 2: 6 agents audited all 908 programme files, 8 agents independently re-verified all 1003 lessons in random mixed groups (to catch errors introduced by wave 1), 1 agent audited spec, schemas, tooling and docs.

| Area | Result |
|---|---|
| Programmes (908) | ~170 files changed: control characters (\x03, U+037A, U+0358, U+0372, U+F0D7), page-footer debris in all IX–XII pedagogic/sport programmes, ã/ǎ/ā → ă (remaining ǎ normalised afterwards), split capitals ("F ranz"), typos, a garbled anion item and a duplicate trumpet CS restored from sibling programmes |
| Lessons, independent re-verification (1003) | 0 broken answer keys or arithmetic; ~45 further fixes: "două domenii" wording in 18 Religie lessons (programmes have 4 domains), off-topic hygiene step in prf-x-111 replaced by a numeric one, a Hebrew politeness-plural claim dropped, misfit tags removed, explain prompts that were questions rewritten, length giveaways |
| Spec, schemas, tooling, docs | alias-bomb and oversize YAML guarded, media `..` traversal blocked, numeric-verify crash/NaN fixed, `manipulate` counted as graded, deep prerequisite chains handled, docs counts and tool descriptions corrected, spec 11 §11.3 gained its 9 missing disciplines; 12 negative fixtures and ~35 unit cases added; selftest now 75 ok |
| Final | validator OK (0 errors), selftest 0 FAIL, reuse lint compliant |

Not repairable without the official sources or human reviewers: ~200 programme items cut mid-parenthesis, mid-word truncations (030-xii, 046-xii, 011-xi, orv-gimnaziu), garbled repertoire/mechanics/ucraineana tables, nine empty items referenced by `covers`, duplicate CS text (chi-cs-matinfo-ix IX.CS.6.4/6.5, rel-rc-hu-x), scrambled dan-cs domain items, CS numbering gaps (tea-309-xi, tea-311-x, tmz-281-x); 33 generic confessional "parabolă" lessons and 8 "prez" clones; Religie claims need cult review; foreign-language and Romani texts need native review; every lesson remains an unreviewed AI draft.

## Addendum 46 — twenty-second adversarial pass, third and fourth waves of agents (v3.18)

Wave 3 (17 agents + 6 follow-ups): the programme items that earlier passes could not repair were rebuilt from the official annex text kept locally (`/tmp/src`, `/tmp/corpus`): 12 agents covered all 908 programmes (~1,900 items repaired: truncated or fused items, dance and instrument tables, history, music, pedagogy), then 6 follow-up agents restored the full wording wherever a first-pass agent had wrongly cut items to 170 characters (the programme schema has no item length limit). 3 agents rewrote the 34 generic confessional "parabolă" lessons per programme and grade; 2 agents differentiated the 37 cloned lessons (chemistry tracks, Latin numerals, prez, rmm, stia, mat sn); 3 agents independently re-verified all rewritten lessons (fixes: an unsupported prayer claim, the Cyrillic date, gender-presuming greetings, a wrong feedback, concept ids).

Wave 4 (10 agents, 1003 lessons in a new random shuffle): new check classes — lesson `concepts`/`serves` against the concepts of its own programme (≈130 lessons re-linked), choice steps with fewer than 3 options (≈250 given a real third distractor), unused or misfit misconception tags, answer position and length giveaways, off-topic steps.

Final state: validator OK (0 errors); warnings 775 → 262 (cloned bodies 0); selftest 0 FAIL; reuse compliant; no control characters, no cedilla/ã/ǎ forms left. Verification notes of 424 programmes no longer claim items are cut at 170 characters; 86 notes still say "about 170" because those programmes were not restored.

Not repairable without a human or a clean source: scrambled repertoire/mechanics/ucraineană/romani tables and ~250 music items; ~130 prf items ending in "…" (interleaved source columns); dan-297-xii D3–D8; domains built from the CS/EAI tables (316-ix/x/xi, 290-xi/xii, 280-xi); empty chimie items; lessons whose programme has no fitting concept (e.g. lmt-ix alfabet polonez/grec/italian, prf-093/094/095/100/101/104, chi-x-cantitate-militar, ped-xi-incalzire-067); template "Structura programei" lessons for programmes with only 2 general competences; confessional claims (Religie), foreign-language and Romani texts need native/cult review; every lesson remains an unreviewed AI draft.

## Addendum 47 — twenty-third adversarial pass, wave 5: visual recovery from source PDFs (v3.19)

Wave 5 (12 agents, 70 programmes, ~250 items that earlier text-layer extraction left empty, truncated with "…", fused or with unbalanced parentheses): the source PDF pages were rendered (`pdftoppm`) and read visually, column by column, and the official wording was restored. Ids, codes, `covers` and `verified` were not changed.

| Area | Result |
|---|---|
| Programme items | ≈70 programmes repaired; empty/fragment items filled or removed with their concepts (covers renumbered where needed); domains that bled in from other grades (music instruments, tourism, chemistry) removed after checking that no lesson referenced them; originals kept in the working backups |
| Typography | residual cedilla ţ/ş in electronica-automatizari-100-x normalized |
| Final | validator OK (908 programmes, 1011 lessons, 0 errors); warnings 262 → 130; selftest 0 FAIL; reuse compliant |

Still open (needs a human or a cleaner source): canto-popular anthology tables (IX D18+, XI D4–D74), harpa-xii and flaut repertoire groups, flaut-256-ix D4–D12 (other-grade junk, not removed), ped-117-x domains 10–14 missing, alimentatie D2–D4 under the wrong modules (corrected text saved in the agent's working files), chi-matinfo D4/D6 domain boundaries, duplicated "cationi" item (chi-militar-xii D3.6/D4.2), Romani items missing from the source table, Ukrainian specialisation column, contrabas-253-ix fragments D16/D21. All lessons remain unreviewed AI drafts.

## Addendum 48 — twenty-fourth adversarial pass, wave 6: 17 agents (v3.20)

Wave 6 (6 programme agents on the 41 programmes still flagged, 10 lesson agents re-auditing all 1003 lessons in a new random shuffle, 1 spec/tooling agent).

| Area | Result |
|---|---|
| Programmes (41 files) | flaut-256 IX–XII rebuilt from the class tables (other-grade domains removed, missing Studii/românesc domains added); contrabas IX–XII repertoire D4–D10 rebuilt; canto-popular IX–XII bleed domains removed, CS 2.2 added; harpa X–XII repertoire and CS 1.4 added; alimentatie-104 realigned to the 4 modules; hu-117-x domains 10–14 added; chimie matinfo/militar/sn/XI/IX domain boundaries corrected; formulas restored in matinfo-ix/x/xi/xii, militar-xii, mat-xii |
| Lessons (1003) | ≈400 edited: ~230 serves/concepts inconsistencies resolved (concept links added or step serves retargeted), ~60 length-bias steps, ~25 two-option questions given a third distractor, wrong-language or cloned lessons localised (cs, sk, de, fr, es, tr, uk, el, he, bg), confessional claims attributed to their tradition, 1 factual error (Proverbe 9:10), 2 fragile `^` verify expressions, decimal points in prose, mistranslated military command; all numeric keys recomputed, none wrong |
| Tooling | list enumerators ("a)", "1)") no longer trigger the unbalanced-parentheses warning (`_strip_enumerators`); a looping `spec/spec` symlink removed; lesson.schema.json regenerated byte-identical; selftest 128 ok / 0 FAIL |
| Typography | residual ţ in flaut-256-x normalized |
| Final | validator OK (908 programmes, 1011 lessons, 0 errors); warnings 130 → 19; selftest 0 FAIL; reuse compliant |

Still open: canto-popular regional repertoire tables, 5 lessons without a fitting programme concept (anunt-gara, observare-copil, mat-ix-sn, it-inviti, indicatii-orientare), concept ids in alimentatie-104 and chimie-xi no longer matching domain numbers (cosmetic), harpa XI CS 2.1 mislabelled in the source, registry code `ant` seeded without programme or lessons, concept `serves` in many programmes mechanical, foreign-language and Romani texts need native review, confessional claims need cult review. All lessons remain unreviewed AI drafts.

## Addendum 49 — twenty-fifth adversarial pass, wave 7: independent re-verification of waves 5–6 (v3.21)

Wave 7 (16 agents): 8 agents re-verified, with fresh eyes, the 401 lessons edited in wave 6 (they assumed the previous editors had introduced errors); 8 agents re-verified the 82 programmes edited in waves 5–6 against the rendered source pages and rebuilt the concept layer.

| Area | Result |
|---|---|
| Lessons (401 re-verified) | ≈75 further fixes: wrong text copied between lessons (flaut-256-x CG.1), XOR bug in a `verify` expression, Osea 11:1, "me levanto" gloss, Turkish tense, Hebrew phrase, invented programme attributions (unit names such as "Eu Acționez!"), answer-leaking feedback/titles, serves remapped to the CS actually taught, B1 phrases in an A0 course, near-clone rewritten; non-existent concept in the pH lesson replaced; all numeric keys recomputed |
| Programmes (82 re-verified) | missing CS restored (XI.CS.1.2 tmz, XI.CS.2.1 harpa, X.CS.2.5 chimie, IX.CS.1.6 chimie, CS 2.4 vioară); merged bullets split back into source items; repertoire merged into the source categories; resource lists, specialisation column and "Observații" notes removed; technological annexes 93/102/107/108/114 rebuilt from the content tables; rromani D3 completed (27); concept `serves` rewritten by meaning (rotation-style serves eliminated), prerequisite DAGs acyclic, every CS served, `verification_note` counts updated |
| Final | validator OK (908 programmes, 1011 lessons, 0 errors); warnings 19 → 6; selftest 0 FAIL; reuse compliant; no control characters or cedilla forms |

Still open: canto-popular regional repertoire tables; a few lessons pin concepts to CS they only partly cover; foreign-language and Romani strings need native review; confessional claims need cult review; all lessons remain unreviewed AI drafts; 44 official programmes at `verified: structure`.

## Addendum 50 — twenty-sixth adversarial pass, wave 8: near-clone lessons and never-revisited programmes (v3.22)

Wave 8 (20 agents): a similarity scan (4-gram Jaccard ≥0.35) found 425 near-clone lesson pairs that the exact-clone check could not see; 8 agents rewrote 332 lessons (≈330 "Structura programei" and Religie lessons regenerated from each programme's own CG/CS/domains/hours; maths/chemistry lessons given different contexts and recomputed `verify` values). 10 agents scripted-audited the 826 programmes no earlier wave had revisited (≈350 repaired: repertoire tables parsed as domains rebuilt from the source bullets, merged bullets split, page/column/"Observații" bleed removed, truncated items completed, rotation-style concept `serves` re-mapped by content, `verification_note` counts updated); 1 agent modelled the canto-popular regional repertoire (37 domains × 4 classes); 1 agent added the near-clone validator rule (`similarity ≥ 0.6`, inverted index, 4 unit cases) and its documentation.

Final: validator OK (908 programmes, 1011 lessons, 0 errors); warnings 6 → 57, of which 16 are the new near-clone warnings (tmz IX–XII lessons whose programmes share identical text), ~25 length-bias and 17 unbalanced-parenthesis advisories; selftest 0 FAIL; reuse compliant; cedilla forms normalized.

Still open: the 16 tmz near-clones; condensed programme items documented as such (mem-primar, lmt-hu, bio, ped-cs-*, primary religion, efs, mat/stn/dpc primar); rotation-style `serves` in ≈9 programmes and ≈35 rel-* programmes; programmes not examined (fiz-sn-xi, fiz/mat-arhitectura, rom/ist-filologie, lcl-other-ix has no official text); canto-popular repertoire parsed from the text layer only; foreign-language, Romani and music-pedagogy texts need native/teacher review; confessional claims need cult review; all lessons remain unreviewed AI drafts.

## Addendum 51 — rename back to AhaOrbis, site and mobile drafts (v3.23)

On 2026-12-01 the owner reinstated the name **AhaOrbis** everywhere (text, paths, schema ids, generated site, review pack). Finding #1 of this review (collision with the AHA! mark of Aha! Labs Inc. and crowded ORBIS marks in classes 9 and 42) was **not refuted**: ADR 0009 now records a conscious acceptance of the risk, with the clearance conditions unchanged (TMview/EUIPO/OSIM, handles, domains, native-speaker checks). Historical mentions of Heurion remain only in ADR 0009, spec 01 §1.7 and the audit texts.

Added as drafts, clearly labelled: `apps/pwa` (offline web app: HTML/JS, strict CSP, service worker, `explain`/`numeric`/`choice` steps, math as plain text), `apps/mobile` (Tauri 2 shell for Android and iOS, ADR 0004) and `.github/workflows/mobile-draft.yml` (manual, unsigned). None of it was built on a device or audited for accessibility; the mobile CI was never run; no icons, lockfile or signing exist yet. The identifier `tf.trom.ahaorbis.draft` is a placeholder.

The presentation pages (RO/EN) gained a user guide with 9 screenshots plus a dark-mode capture, embedded as data URIs so the page CSP stays `img-src data:`. The captures come from the web draft in a phone-sized headless Chrome window (`tools/gen/guide_shots.mjs`, run by hand, not in CI); they are not captures of the Android or iOS apps, which do not exist as builds yet.

The web app draft is also published at `/app/` on GitHub Pages (`docs/app`, generated by `mk_pages.py`). The workflow `mobile-draft.yml` now builds a debug-signed APK and an unsigned IPA and attaches them to the pre-release `draft-latest`; README and presentation pages link to those files. Both builds ran successfully on GitHub on 2026-12-01 (APK about 460 MB, debug-signed, all ABIs; IPA about 2.6 MB, unsigned, built outside Xcode's Tauri pre-build step after the first iOS attempts failed on the scheme name and on the build configuration); neither was installed or run on a device, and the IPA cannot be installed without re-signing.

The presentation also has a browsable index of all seed lessons (`site/lessons.html`, `site/lectii.html`: grouped by discipline and grade, with a filter; each entry links to the lesson YAML on GitHub), linked from the navigation, the guide, the sample step and every discipline chip (38 of 39 disciplines have seed lessons; the link opens that discipline on the lessons page).

Every lesson in that index opens its exercises (`site/lectii-<discipline>.html`, `site/lessons-<discipline>.html`, 38 disciplines × 2 languages): each step with its options, answer, hints and explanation, collapsed for reviewers. Formulas are converted from LaTeX to plain Unicode text by a light converter in `mk_site.py` (fractions, indices, common symbols); a few exotic constructs stay approximate. The pages are static; they do not grade answers.

The web app now contains all 1011 seed lessons (`apps/pwa/data`, 2.5 MB, generated; CC BY-SA 4.0 via a REUSE override) and runs every step type, including expression equivalence, reorder, categorize and match; it has a discipline/grade browser, search, local-only progress and an offline cache of all lessons. `engine.js` holds the checking logic; `apps/pwa/test-engine.mjs` (also a CI step) feeds each of the 4139 steps its own answer (0 failures) and the UI was driven end to end for 44 lessons covering every step type and one lesson per discipline. Not done: math rendering beyond plain text, audio/images, spaced-repetition review cards (`review_card` flags are ignored), accessibility audit, device tests. The mobile shells copy the same data, so the next `mobile-draft` run includes it.

Verification: validator OK (908 programmes, 1011 lessons, 0 errors), selftest 0 FAIL, REUSE compliant.

### Addendum 51, continued (1 December 2026)

- Presentation redesign (orbital map, Bricolage Grotesque and Literata under OFL-1.1, light/dark switch, click effects off under reduced motion, zoom bar and share bar, Open Graph and Twitter cards with `og-ro.png` and `og-en.png`).
- Web app and mobile shells (same code): formulas rendered with the vendored KaTeX (MIT; `trust: false`, DOM output only), the first original image lesson asset (`ro-mat-ix-progresii-001`, CC BY-SA 4.0, with `alt` text and `ASSETS.yaml`), image/audio/video blocks with transcript, "Listen" through the device's speech synthesis where it exists, a Leitner review deck for the 360 `review_card` steps (kept on the device only), light/dark switch, new interface.
- Accessibility: an automated axe-core run (WCAG 2.0/2.1 A and AA, best practice) on the app home and a lesson screen and on the presentation, in light and dark, reports no violations. This is not a screen-reader test and not a human audit; it is still open for real assistive-technology testing on devices.
- Not done: audio files (no recorded audio exists yet; the player code is untested on real audio), device testing of the Android and iOS builds.
- Accessibility panel (text size, high contrast, reduced motion, readable text, underlined links, read aloud) in the presentation and in the app, kept on the device only; share bar moved to the bottom (horizontal, wraps on phones and tablets, can be hidden); zoom bar shows the current percentage and resets on click. axe-core still reports no violations with the panel open.
- Presentation: easter egg on the star in the centre of the orbit map (three rotating effects and a message; keyboard-reachable; reduced to the message alone under reduced motion). Share preview images now show the coloured orbit drawing.
- App interface reworked toward a Brilliant-like experience: landing hero with tilted sample cards and 3D green buttons; full-screen lesson player (close button, progress bar, points, framed card, bottom Check/Continue/Why? buttons, mascot with feedback bubble, green/red frame states). Original design, no Brilliant assets or text. axe-core clean on the home and player screens in both themes.
- Interactive steps added to the web app: slider.number and numberline.point (manipulate), graph.points and graph.line (plot), fill, text, select-text, hotspot, plus drag-to-reorder with the existing buttons as the keyboard alternative. Engine checks and self-tests cover them; demo lesson ro-mat-ix-interactiv-001. Verified only in a local browser run (all eight steps solved, no console errors); not tested on devices or with a screen reader. Mobile presentation header: accessibility, theme and language buttons now sit on the nav's last row.
- Interactive steps added to existing lessons: ro-mat-viii-functia-afina-001 (graph.line through two points, number-line zero of a function) and ro-mat-vi-operatii-numere-intregi-001 (number-line subtraction of a negative). Draft, AI-written, not teacher-reviewed; engine self-test covers them.
- Presentation header on phones: one row with the logo (tap opens the navigation menu, on every page), then accessibility, share (standard share icon, toggles the share bar), theme and language buttons. Sub-pages got their own menu (presentation, guide, disciplines, all lessons). Checked in local captures only.
- More interactive steps in existing lessons: Pythagoras (points on a grid, number-line hypotenuse), area with sine (angle slider), percentages (number line), fractions of a number (slider at 3/4). Draft, AI-written, not teacher-reviewed; validated and self-tested only.
- All match and categorize steps in every lesson now use tap-to-pair and tap-to-bin interaction (coloured pairs, bins) instead of drop-down lists; lesson completion shows confetti (off under reduced motion). Verified with one match and one categorize step in a local browser run; not on devices.
- Every numeric step whose key is a plain number now also offers a number line, synced with the text box (range inferred on a coarse scale, steps of the key's own precision; skipped when out of range). No content changed. Checked in a local browser on one step; axe not re-run on this screen (the injected script was blocked by the page CSP), but the slider has an accessible name.
- Explanation steps with several paragraphs now reveal one paragraph per tap; expression steps show a live formatted preview of what is typed (simple conversion of * ^ sqrt and a/b). Applies to all lessons, no content changed. Checked on one lesson each in a local browser run.
- Answer flow reworked toward the Brilliant pattern for every graded question: Check stays disabled until the pupil interacts; result appears in a bottom sheet (green or red, title, explanation, Continue inside it); choice options are lettered tiles that turn green or red after Check and can be retried. Checked on one choice step (wrong and right) on phone and desktop sizes in a local browser; axe not re-run on the new sheet.
- Progress layer added to the web app, all local (no account, no server): points per lesson, level, day streak shown as a ring around the day's goal (30 points), week strip, 11 badges with original names, stars per lesson (first-try score), a daily challenge lesson chosen by date, and an end-of-lesson summary. Rules live in engine.js and are covered by the engine self-test. Deliberately not built: leaderboards (need a server and tracking), hearts or lives and loss-based streak pressure. Checked in a local browser run only; not on devices; the streak uses the device clock and local date.
- Discipline screens now default to an orbit map per grade (lessons as round nodes on a winding path; done = green with stars, first unfinished = amber and pulsing; no locking), with a toggle back to the list that is remembered on the device. Checked in a local browser capture at phone width; not on devices.
- "Pick up where you left off": a home card (next unfinished lesson in the discipline last opened) and a button on each discipline screen that scrolls to and focuses the current node. Last-opened lesson stored locally. Checked in a local browser run.
- "Aha's corner" (inspired by the feature categories of kids' quiz apps such as kidibot.com; no names, characters, text or images taken): a robot buddy with colours and accessories unlocked by level, a short original story mission advancing every 3 finished lessons, a good-deeds list (+5 points each, max 3 a day), a local quiz maker with play, download and import (strict validation, plain text only), and a printable 7-day report for parents. Everything stays on the device; no class messaging, rankings or accounts. Checked in a local browser run (deed, quiz creation and play); the download/import path and printing were not exercised. Not tested on devices; texts are AI-drafted.
- Family challenge (no server): one person creates a weekly points goal and shares a challenge code; each member shares a result code (name and weekly points); pasting codes into the challenge shows the team total against the goal. Codes are base64url JSON, decoded with strict type and length checks (covered by the engine self-test), at most 12 members. Codes are not signed, so anyone can type a false result; it is a trust-based family game, not a competition. Checked in a local browser run (create, add a member result, goal reached); copy-to-clipboard and phone use not tested.

# 12. Threat model and abuse cases

Scope: the repository, the build and release pipeline, content packs, and the app. Method:
list what must be protected, who could hurt it, how, and what we do about it. Revisit before every
major release and after any incident.

## 12.1 Assets

1. Pupils' safety and privacy (minors; nothing identifying is collected).
2. Correctness and neutrality of the courses.
3. Integrity of the build: what users install is what the maintainers reviewed.
4. The project's reputation and the name.
5. Contributors' time (spam, abuse) and maintainers' credentials.

## 12.2 Actors

Curious pupils; well-meaning contributors who make mistakes; malicious or careless contributors;
supply-chain attackers; people who want to push propaganda or advertising into lessons; impostors
publishing look-alike apps; automated scrapers.

## 12.3 Threats and mitigations

| # | Threat | Mitigation | Status |
|---|---|---|---|
| T1 | A pull request smuggles code into CI through content (YAML tags, `verify` strings) | YAML 1.2 safe parsing with file-size, alias-count, nested-alias and nesting-depth limits (checked before parsing); SVG assets scanned for script and external references; symlinks refused; restricted grammar + CPU timeout for `verify.sympy`; injection fixture; media `src` paths without `..` (schema) and resolved inside the lesson directory (validator); PRs run read-only without secrets; no `pull_request_target` | implemented (validator), CI rules in spec 07 §7.4 |
| T2 | XSS via lesson text (HTML, KaTeX macros, links) | no raw HTML; allowlisted Markdown; KaTeX `trust:false`; CSP without `unsafe-eval`; external links only in `explain` | specified; to be tested in the player |
| T3 | Malicious or corrupt content pack | `tools/pack`: reproducible build, per-file hashes, k-of-n Ed25519 signatures, traversal/symlink/duplicate/case-collision/size checks, a caller cannot lower the signature threshold, all attack cases in `--selftest` (ADR 0011); player-side verification still to build | implemented in tools; player pending |
| T4 | Malicious progress-import file | treat as untrusted; schema + size limits; never executed | specified |
| T5 | Supply-chain compromise (npm/PyPI/actions) | tool dependencies hash-locked (`--require-hashes`); CI actions pinned to commit SHAs; no third-party actions; Dependabot; licence audit (`reuse lint`); SBOM and JS lockfiles pending (spec 06 §6.3) | partly implemented |
| T6 | Sandbox escape or abuse in `code` steps | Worker/WASM sandbox, no network or storage, CPU/memory/time limits, kill on timeout; ADR before the `inf` course | deferred to ADR |
| T7 | Content captured by propaganda, advertising or hidden commercial promotion | extended review panel for sensitive subjects; invented firms/people; sponsor policy (spec 10 §10.5) | specified |
| T8 | Copyright contamination (copied text, images, lyrics, artworks, AI regurgitation) | original-content rule; `ASSETS.yaml` licences; AI disclosure; reviewer checklist | specified |
| T9 | Privacy leakage via exports, logs, crash reports | no telemetry; free text and `reflect` stay local; exports exclude them by default | specified |
| T10 | Harm to children through content (unsafe experiments, health/legal/financial advice, disclosures) | spec 08 §8.9; health professional on review for `san`, `bio` | specified |
| T11 | Look-alike apps or phishing under the name | `TRADEMARKS.md`, signed packs, official-channel list (ADR 0009, 0011, 0012) | policy written; official channels pending |
| T12 | Maintainer account takeover | 2FA, signed commits/tags, branch protection, two-person review for releases once there are two maintainers | specified |
| T13 | Wrong answers shipped (bad keys) | independent `verify` derivation recomputed in CI; reviewer; pilot; deprecation path | implemented for numeric/expression |
| T14 | Service-worker poisoning or stale cache serving old, wrong content | versioned caches, integrity check at activation, an in-app "content version" screen | specified |
| T15 | Denial of service by oversized content (huge media, giant YAML) | schema limits, file-size caps (1 MiB per YAML file, pack caps in ADR 0011), alias, nested-alias and nesting-depth limits and a CPU limit on answer-key evaluation in `tools/validate`, CI timeouts | partly implemented |
| T16 | Accessibility regressions excluding disabled pupils | axe-core in CI, manual screen-reader pass per release | specified |
| T17 | Signing key stolen or coerced | k-of-n signatures (threshold 2), keys kept offline, `not_after` expiry and `revoked` flag in `trusted-keys.json`, rotation by pull request with a written fingerprint check | implemented in tools; keys not yet created |
| T18 | Self-review or reviewer collusion | reviewer registry, independence and panel-size checks in the validator (extended panel for `review_panel: extended` disciplines and for lessons with `content_notes`); the validator cannot check reviewer roles or real-world independence (ADR 0013) | implemented; reviewers not yet recruited |
| T19 | Rollback: a mirror replays an old, validly signed pack with a known error | app refuses lower versions of an installed pack id; revocation list in the trust file | specified; app side pending |
| T20 | Tampering with or tracking via the presentation pages | pages make no external requests, carry a hash-only CSP, and are regenerated and diffed in CI | implemented |
| T21 | Non-free or incompatible media inside lessons | schema allows only CC0, CC BY 3.0/4.0, CC BY-SA 3.0/4.0, public domain, with source and attribution | implemented |
| T22 | DCO sign-off exposes a real name and e-mail (GDPR) | stated in CONTRIBUTING; stable pseudonym allowed; no sign-off, no merge (`check_dco.py`) | implemented |

## 12.4 Out of scope

Cheating by pupils (answer keys ship inside packs by design, because the app works offline and
exists to teach, not to examine); protection against a fully compromised device.

## 12.5 Reporting

Security reports go to the private address in `SECURITY.md`, never to public issues.

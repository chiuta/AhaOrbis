# 0011. Signed, reproducible lesson packs

- **Status:** Accepted (2026-11-30): implemented in `tools/pack`, attack cases in `--selftest`
- **Date:** 2026-11-30
- **Deciders:** project owner

## Context

Lesson packs are the product (ADR 0002) and carry answer keys and instructions that pupils trust.
A digest only detects corruption; a malicious mirror or a stolen key could ship wrong or harmful
lessons. The spec left the signature scheme as "ADR TBD" (spec 04 §4.8, spec 05 §5.8).

## Options considered

1. Digest only: no protection against a malicious mirror.
2. Sigstore (keyless): needs online services and an identity provider, against offline-first and
   trade-free aims.
3. minisign or age-based signatures: simple, but one signature per file and no built-in threshold.
4. **Ed25519 detached signatures over a canonical manifest, k-of-n threshold, offline verification.**

## Decision

Option 4, implemented in `tools/pack/pack.py`.

- Pack = deterministic ZIP: fixed timestamps, sorted entries, no compression, so anyone can rebuild
  and compare.
- `manifest.json` is canonical JSON (sorted keys, no whitespace) listing path, SHA-256 and size of
  every file. Signatures are over the exact manifest bytes.
- `governance/trusted-keys.json` lists trusted public keys and a `threshold` (default **2**). Keys
  may carry `not_after` and `revoked`. Verification needs `threshold` valid signatures from distinct
  trusted keys. The same key twice counts once.
- Verification fails closed: unknown, missing, altered or extra entries; unsafe names (absolute,
  `..`, backslash, symlinks, duplicates); size limits; non-canonical manifest; threshold below 1.
- Private keys stay offline (hardware token or an air-gapped machine) and never enter the repository.
  Adding or removing a trusted key is a pull request with a written fingerprint confirmation by a
  second maintainer.
- The app must also refuse a downgrade of an installed pack id (spec 04 §4.8).

## Consequences

- No keys exist yet and `trusted-keys.json` is empty: no pack can verify until the maintainers
  generate keys (`pack.py keygen`). That is intended.
- Two signers are needed for every release, so releases need two people; until then the threshold
  can be lowered to 1 by an explicit commit that is visible in history.
- A signature says "these maintainers released this", not "this is correct"; correctness rests on
  review (ADR 0013).

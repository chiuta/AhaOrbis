# 0001. Offline-first and trade-free

- **Status:** Accepted
- **Date:** 2026-11-30
- **Deciders:** project owner

## Context

Target users include pupils with poor or metered connectivity and schools with restricted networks.
The project follows a trade-free philosophy: no advertising, tracking, data sale or paid tiers.

## Options considered

1. Cloud-first app with accounts and analytics: easy sync and insight, but requires servers, personal
   data of minors, and contradicts the philosophy.
2. Offline-first local app, optional export/import: more work for sync, no personal data.

## Decision

The app is **offline-first**: after installing the app and a content pack it works with no network.
**No telemetry, no accounts, no ads, no paid tier.** Progress is stored on the device and moved by
explicit export/import.

## Consequences

- No usage analytics: quality feedback comes from pilots and issues (spec 08).
- Sync, classroom dashboards and anything networked need their own ADR and a data-protection
  assessment (spec 05 §5.5, spec 09 §9.5).
- Update delivery must tolerate being offline for long periods (packs carry `min_engine`).

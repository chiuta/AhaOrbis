# 0012. Trade-free promise enforced through the trademark

- **Status:** Accepted (2026-11-30)
- **Date:** 2026-11-30
- **Deciders:** project owner

## Context

The project's central promise is trade-free: no advertising, no data sale, no tracking, no accounts
required, no paywall (ADR 0001). No open-source licence can enforce that in forks, because a licence
that forbids advertising or tracking is not open source. MPL-2.0 for code (ADR 0007) allows
commercial reuse of the code.

## Decision

- Code and content are free under their licences. The **name and logo** are not licensed; they may be
  used only by builds and services that keep the promise (`TRADEMARKS.md`, spec 10 §10.7).
- Forks and commercial users are welcome to the code and content under another name.
- The promise is: no advertising; no sale, sharing or profiling of user data; no account needed to
  learn; no paywall on lessons; offline after installation; progress on the device unless exported;
  changed lessons marked unreviewed.
- Because the name is not yet registered, the policy is a statement of intent and a basis for
  objecting to confusing use; registration (EU and Romania) is a decision for after name clearance
  (ADR 0009).

## Consequences

- Official release channels must be listed publicly once they exist (threat T11).
- A trademark can be lost by not policing it; the maintainer keeps a short log of requests.
- This does not stop a fork from adding advertising under its own name, and says so.

# apps/

Thin shells that package the shared UI and contain no business logic (ADR 0004).

- `pwa/`: **draft** offline-first web app (plain HTML/JS, no dependencies, no CDN, strict CSP, service worker).
  Supports `explain`, `numeric` and `choice` steps; other step types are skipped; math is shown as plain text.
  `python3 -I apps/pwa/build_lessons.py --limit N` bundles lessons into `lessons.json`. Open it with any static server.
- `mobile/`: **draft** Tauri 2 shell for Android and iOS around the PWA. Not built on a device.
- `desktop/`: planned (Tauri 2), no code yet.

Everything here is a draft: no accessibility audit, no device tests, no signed builds, no store listings.

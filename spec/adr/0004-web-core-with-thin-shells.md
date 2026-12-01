# 0004. One web core, thin platform shells

- **Status:** Proposed
- **Date:** 2026-11-30
- **Deciders:** project owner

## Context

Targets: web, Windows, macOS, Linux, Android, iOS. A small team must maintain one UI.
Interactive math (graphs, drag, formulas) and accessibility favour real DOM/SVG over canvas.

## Options considered

1. **Web core (Svelte + TypeScript) with PWA and Tauri 2 shells.** One codebase, DOM-based a11y,
   small desktop binaries; mobile via Tauri 2 is newer than desktop.
2. Flutter: one codebase, but custom-rendered text/math complicates accessibility and selection.
3. Native per platform: best fidelity, several times the maintenance.
4. Electron + Capacitor: proven, but two wrapper stacks and larger binaries.

## Decision

Option 1. PWA is the reference platform and always works; Tauri shells package it for desktop and
mobile. If Tauri mobile proves inadequate for a platform, revisit with Capacitor for that platform
only, behind the same `ui` package.

## Consequences

- Shell code stays thin: packaging, file export/import, updates, no business logic.
- Platform-specific APIs are wrapped behind a small `platform` interface in `ui`.
- A prototype on Android and iOS is needed early to validate this ADR (Proposed → Accepted).

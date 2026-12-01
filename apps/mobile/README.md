# AhaOrbis mobile (DRAFT)

Tauri 2 shell (ADR 0004) that packages the PWA in `../pwa` for Android and iOS. **Draft:** never built or
run on a device in the authoring environment; there is no signing, no store listing, no release.

- Identifier `tf.trom.ahaorbis.draft` is a placeholder (name not cleared, ADR 0009).
- `src-tauri/icons/icon.png` is not committed: generate with `npx tauri icon ../pwa/icon.svg` (needs a PNG; export the SVG first).
- Android: `npm ci && npx tauri android init && npm run android:build` (needs JDK 17+, Android SDK/NDK, Rust).
- iOS: macOS with Xcode only: `npx tauri ios init && npm run ios:build` (unsigned debug).
- CI: `.github/workflows/mobile-draft.yml` (manual trigger; Android debug APK on Ubuntu 26.04, iOS simulator build on macOS). Untested.
- Run `npm install` once to create `package-lock.json` and commit it before relying on CI.

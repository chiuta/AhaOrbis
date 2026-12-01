// Copies the PWA (apps/pwa) into apps/mobile/dist: the shell contains no business logic (ADR 0004).
import { cpSync, rmSync, mkdirSync } from "node:fs";
const src = new URL("../../pwa/", import.meta.url), dst = new URL("../dist/", import.meta.url);
rmSync(dst, { recursive: true, force: true }); mkdirSync(dst, { recursive: true });
for (const f of ["index.html", "app.js", "style.css", "engine.js", "theme.js", "a11y.js", "a11y.css", "sw.js", "manifest.webmanifest", "icon.svg", "icon.png"]) cpSync(new URL(f, src), new URL(f, dst));
for (const d of ["vendor/", "fonts/"]) cpSync(new URL(d, src), new URL(d, dst), { recursive: true });
cpSync(new URL("data/", src), new URL("data/", dst), { recursive: true });
console.log("web copied");

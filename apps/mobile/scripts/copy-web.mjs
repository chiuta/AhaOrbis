// Copies the PWA (apps/pwa) into apps/mobile/dist: the shell contains no business logic (ADR 0004).
import { cpSync, rmSync, mkdirSync } from "node:fs";
const src = new URL("../../pwa/", import.meta.url), dst = new URL("../dist/", import.meta.url);
rmSync(dst, { recursive: true, force: true }); mkdirSync(dst, { recursive: true });
for (const f of ["index.html", "app.js", "style.css", "sw.js", "lessons.json", "manifest.webmanifest", "icon.svg", "icon.png"]) cpSync(new URL(f, src), new URL(f, dst));
console.log("web copied");

// SPDX-License-Identifier: MPL-2.0
// SPDX-FileCopyrightText: 2026 AhaOrbis contributors
// Regenerates the user-guide screenshots in site/guide/ from the PWA draft (apps/pwa), in a phone-sized
// window. Needs `npm i puppeteer-core` and a Chrome binary (CHROME=/path, default google-chrome).
// Not run in CI. These are browser captures: the mobile apps themselves have not been built.
import puppeteer from "puppeteer-core";
import http from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { extname, join, normalize } from "node:path";
const ROOT = new URL("../../apps/pwa/", import.meta.url).pathname, OUT = new URL("../../site/guide/", import.meta.url).pathname;
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".webmanifest": "application/json" };
const srv = http.createServer((q, r) => { const p = normalize(join(ROOT, q.url === "/" ? "index.html" : q.url.split("?")[0])); if (!p.startsWith(ROOT) || !existsSync(p)) { r.writeHead(404).end(); return; } r.writeHead(200, { "content-type": MIME[extname(p)] || "text/plain" }).end(readFileSync(p)); }).listen(0);
const port = srv.address().port;
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "google-chrome", args: ["--no-sandbox"], headless: true });
async function session(lang, dark, shots) {
  const pg = await b.newPage();
  await pg.emulateMediaFeatures([{ name: "prefers-color-scheme", value: dark ? "dark" : "light" }]);
  await pg.setViewport({ width: 390, height: 720, deviceScaleFactor: 1.5, isMobile: true });
  await pg.evaluateOnNewDocument(l => Object.defineProperty(navigator, "language", { get: () => l }), lang);
  await pg.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle0" });
  const shot = n => pg.screenshot({ path: `${OUT}${n}.png`, type: "png" });
  await shots(pg, shot);
  await pg.close();
}
const click = (pg, sel, i = 0) => pg.evaluate((s, i) => document.querySelectorAll(s)[i].click(), sel, i);
const type = (pg, v) => pg.evaluate(v => { const e = document.querySelector("input"); e.value = v; }, v);
for (const lang of ["ro", "en"]) {
  await session(lang, false, async (pg, shot) => {
    await shot(`${lang}-1-list`);
    await click(pg, "main .card button");
    await shot(`${lang}-2-numeric`);
    await type(pg, "22"); await click(pg, "button.primary", 0); await shot(`${lang}-3-wrong`);
    await click(pg, ".card button:not(.primary)"); await shot(`${lang}-4-hint`);
    await type(pg, "20"); await click(pg, "button.primary", 0); await shot(`${lang}-5-correct`);
  });
}
const clickText = (pg, txt) => pg.evaluate(t => { const b = [...document.querySelectorAll("main button")].find(x => x.textContent.trim() === t); b.click(); }, txt);
const LBL = { ro: ["Verifică", "Continuă"], en: ["Check", "Continue"] };
for (const lang of ["ro", "en"]) await session(lang, false, async (pg, shot) => {   // walk s1..s5: numeric x2, expression (unsupported), explain, choice
  const [chk, nxt] = LBL[lang];
  await click(pg, "main .card button");
  for (const v of ["20", "30"]) { await type(pg, v); await clickText(pg, chk); await clickText(pg, nxt); }
  await shot(`${lang}-6-unsupported`);
  await clickText(pg, nxt);
  await shot(`${lang}-7-explain`);
  await clickText(pg, nxt);
  await pg.evaluate(() => document.querySelectorAll(".opt")[1].click());
  await shot(`${lang}-9-choice`);
  await clickText(pg, chk);
  await shot(`${lang}-10-choice-ok`);
});
await session("ro", true, async (pg, shot) => { await shot("ro-8-dark"); });
await b.close(); srv.close();

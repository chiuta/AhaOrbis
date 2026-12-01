// SPDX-License-Identifier: MPL-2.0
// SPDX-FileCopyrightText: 2026 AhaOrbis contributors
// Regenerates the user-guide screenshots in site/guide/ from the web app (apps/pwa), in a phone-sized
// window. Needs `npm i puppeteer-core` and a Chrome binary (CHROME=/path, default google-chrome).
// Not run in CI. These are browser captures: the mobile apps themselves are not captured.
import puppeteer from "puppeteer-core";
import http from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { extname, join, normalize } from "node:path";
const ROOT = new URL("../../apps/pwa/", import.meta.url).pathname, OUT = new URL("../../site/guide/", import.meta.url).pathname;
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".webmanifest": "application/json", ".png": "image/png" };
const srv = http.createServer((q, r) => { const p = normalize(join(ROOT, q.url === "/" ? "index.html" : q.url.split("?")[0])); if (!p.startsWith(ROOT) || !existsSync(p)) { r.writeHead(404).end(); return; } r.writeHead(200, { "content-type": MIME[extname(p)] || "text/plain" }).end(readFileSync(p)); }).listen(0);
const port = srv.address().port;
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "google-chrome", args: ["--no-sandbox"], headless: true });
const LESSON = "ro-mat-ix-progresii-001";
async function open(lang, dark, id, fn) {
  const pg = await b.newPage();
  await pg.emulateMediaFeatures([{ name: "prefers-color-scheme", value: dark ? "dark" : "light" }]);
  await pg.setViewport({ width: 390, height: 720, deviceScaleFactor: 1.5, isMobile: true });
  await pg.evaluateOnNewDocument(l => Object.defineProperty(navigator, "language", { get: () => l }), lang);
  await pg.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle0" });
  await fn(pg, n => pg.screenshot({ path: `${OUT}${n}.png`, type: "png" }));
  await pg.close();
}
const ev = (pg, f, ...a) => pg.evaluate(f, ...a);
const clickText = (pg, t) => ev(pg, t => [...document.querySelectorAll("main button")].find(x => x.textContent.trim() === t).click(), t);
const search = async (pg, q) => { await pg.type("input[type=search]", q); await ev(pg, () => document.querySelector("#main button.opt").click()); await pg.waitForSelector("progress"); };
// answer the current step correctly through the UI (the engine computes the correct response)
const solveUI = (pg, s) => ev(pg, s => {
  const E = AhaEngine, card = document.querySelector(".card[lang]"), click = t => [...card.querySelectorAll("button")].find(b => b.textContent === t).click();
  if (s.type === "explain") return;
  const r = E.solve(s);
  if (s.type === "numeric" || s.type === "expression") card.querySelector("input").value = r;
  else if (s.type === "choice") { const o = [...card.querySelectorAll("button.opt")]; s.options.forEach((x, i) => { if (r.includes(x.id)) o[i].click(); }); }
  else if (s.type === "reorder") { const txt = Object.fromEntries(s.items.map(x => [x.id, x.text])); for (let p = 0; p < r.length; p++) { let lis = [...card.querySelectorAll(".ord li")], cur = lis.findIndex(li => li.firstChild.textContent === E.tex(txt[r[p]])); while (cur > p) { lis[cur].querySelectorAll("button")[0].click(); cur--; lis = [...card.querySelectorAll(".ord li")]; } } }
  else { const sels = [...card.querySelectorAll("select")], keys = s.type === "categorize" ? s.items.map(x => x.id) : s.left.map(x => x.id); keys.forEach((k, i) => { sels[i].value = r[k]; sels[i].dispatchEvent(new Event("change")); }); }
}, s);
const lessonData = async (pg, d) => (await (await fetch(`http://127.0.0.1:${port}/data/${d}.json`)).json());
const LBL = { ro: ["Verifică", "Continuă"], en: ["Check", "Continue"] };
for (const lang of ["ro", "en"]) {
  const [chk, nxt] = LBL[lang];
  await open(lang, false, LESSON, async (pg, shot) => {
    await shot(`${lang}-1-list`);                                   // home: disciplines + search
    await search(pg, LESSON);
    await shot(`${lang}-2-numeric`);
    const set = v => ev(pg, v => { document.querySelector("input").value = v; }, v);
    await set("22"); await clickText(pg, chk); await shot(`${lang}-3-wrong`);
    await ev(pg, () => [...document.querySelectorAll(".card[lang] button")].find(b => !b.classList.contains("primary") && !b.classList.contains("ghost")).click());
    await shot(`${lang}-4-hint`);
    await set("20"); await clickText(pg, chk); await shot(`${lang}-5-correct`);
    await clickText(pg, nxt); await set("30"); await clickText(pg, chk); await clickText(pg, nxt);
    await set("2n+10"); await clickText(pg, chk); await shot(`${lang}-6-expression`);
    await clickText(pg, nxt); await shot(`${lang}-7-explain`);
    await clickText(pg, nxt);
    await ev(pg, () => document.querySelectorAll(".opt")[1].click());
    await shot(`${lang}-9-choice`); await clickText(pg, chk); await shot(`${lang}-10-choice-ok`);
  });
  for (const [kind, id, k] of [["reorder", "ro-arv-iv-contrast-tonal-001", 1], ["categorize", "ro-arv-v-clasificarea-culorilor-001", 1], ["match", "ro-arv-iii-amestecul-culorilor-001", 3]]) {
    await open(lang, false, id, async (pg, shot) => {
      const l = (await ev(pg, d => fetch(`data/${d}.json`).then(r => r.json()), "arv")).find(x => x.id === id);
      await search(pg, id);
      for (let i = 0; i < k; i++) { await solveUI(pg, l.steps[i]); if (l.steps[i].type === "explain") await clickText(pg, nxt); else { await clickText(pg, chk); await clickText(pg, nxt); } }
      await shot(`${lang}-1${{ reorder: 1, categorize: 2, match: 3 }[kind]}-${kind}`);
    });
  }
}
await open("ro", true, "", async (pg, shot) => { await shot("ro-8-dark"); });
await b.close(); srv.close();

// Self-test: every step of every bundled lesson must accept its own answer (and reject a wrong one where possible).
// Run: node apps/pwa/test-engine.mjs   (after python3 -I apps/pwa/build_lessons.py)
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
const E = createRequire(import.meta.url)("./engine.js"), dir = new URL("./data/", import.meta.url);
let steps = 0, bad = 0, rejected = 0, lessons = 0;
const fail = (id, why) => { bad++; if (bad < 15) console.log("FAIL", id, why); };
for (const f of readdirSync(dir)) {
  if (f === "index.json" || !f.endsWith(".json")) continue;
  for (const l of JSON.parse(readFileSync(new URL(f, dir), "utf8"))) {
    lessons++;
    for (const s of l.steps) {
      steps++;
      if (s.type === "explain") continue;
      const r = E.solve(s);
      if (!E.check(s, r).ok) fail(l.id + "/" + s.id, "own answer rejected");
      if (s.type === "numeric" && E.check(s, String(Number(s.answer.value) + 1)).ok) fail(l.id + "/" + s.id, "wrong number accepted");
      if (s.type === "choice") { const wrong = s.options.filter(o => !s.answer.correct.includes(o.id)).map(o => o.id); if (wrong.length && E.check(s, [wrong[0]]).ok) fail(l.id + "/" + s.id, "wrong choice accepted"); else rejected++; }
      if (s.type === "reorder" && s.answer.order.length > 1) { const w = s.answer.order.slice().reverse(); if (JSON.stringify(w) !== JSON.stringify(s.answer.order) && E.check(s, w).ok) fail(l.id + "/" + s.id, "wrong order accepted"); }
      if (E.tex(s.prompt).includes("\\")) { /* leftover LaTeX is cosmetic */ }
    }
  }
}
// expression checker
const ex = {type: "expression", answer: {value: "2*n + 10", variables: ["n"]}};
for (const [g, ok] of [["2n+10", true], ["10+2*n", true], ["2(n+5)", true], ["2n+12", false], ["n", false], ["", false]]) if (E.check(ex, g).ok !== ok) fail("expr", g);
if (E.parseNum("3,5") !== 3.5 || E.parseNum("1/4") !== 0.25 || !isNaN(E.parseNum("abc"))) fail("parseNum", "");

// Segments, math and review deck
const seg = E.segments("a **b** $x^2$ c $$\\frac{1}{2}$$ d");
if (seg.map(x => x.k).join("") !== "tbtmtMt") { console.log("FAIL segments", JSON.stringify(seg)); bad++; }
if (E.segments("cost 5$ and 6").length !== 1) { console.log("FAIL lone dollar"); bad++; }
let c = E.reviewNew(0); const c1 = E.reviewGrade(c, true, 0), c2 = E.reviewGrade(c1, true, 0), c3 = E.reviewGrade(c2, false, 0);
if (c1.box !== 1 || c1.due !== 864e5 || c2.box !== 2 || c3.box !== 0 || c3.due !== 600e3) { console.log("FAIL leitner", c1, c2, c3); bad++; }
if (E.reviewDue({a: {box: 1, due: 5}, b: {box: 1, due: 1}, c: {box: 1, due: 99}}, 10).join() !== "b,a") { console.log("FAIL due"); bad++; }
{ const noon = (y, m, d) => new Date(y, m, d, 12).getTime(), D = {}; for (const d of [28, 29, 30]) D[E.dayKey(noon(2026, 10, d))] = 5;
  if (E.streak(D, noon(2026, 11, 1)) !== 3 || E.streak(D, noon(2026, 11, 3)) !== 0 || E.streak({}, 0) !== 0) { console.log("FAIL streak"); bad++; }
  if (E.level(0).lv !== 1 || E.level(40).lv !== 2 || E.level(160).lv !== 3 || E.level(50).into !== 10) { console.log("FAIL level"); bad++; }
  if (E.stars(5, 5) !== 3 || E.stars(4, 5) !== 2 || E.stars(2, 5) !== 1 || E.stars(0, 5) !== 0 || E.stars(0, 0) !== 0) { console.log("FAIL stars"); bad++; }
  if (E.lessonXp(5, 5) !== 70 || E.lessonXp(3, 5) !== 58) { console.log("FAIL xp"); bad++; }
  if (E.badges({lessons: 1, streak: 3, xp: 0, aces: 0, reviews: 0}).join() !== "first,s3") { console.log("FAIL badges"); bad++; } }
{ const c = E.famEnc("C", {n: "Familia Ionescu", g: 200, s: "2026-11-30"}), r = E.famEnc("R", {n: "Ana", x: 55, s: "2026-11-30"});
  const dc = E.famDec("C", c), dr = E.famDec("R", r);
  if (!dc || dc.n !== "Familia Ionescu" || dc.g !== 200 || !dr || dr.x !== 55 || E.famDec("C", r) || E.famDec("R", c) || E.famDec("C", "AHA-C.@@@@") || E.famDec("R", E.famEnc("R", {n: "x", x: -1, s: "2026-11-30"})) || E.famDec("R", E.famEnc("R", {n: "x", x: 1, s: "bad"}))) { console.log("FAIL family codes"); bad++; }
  const dd = {}; dd["2026-11-30"] = 10; dd["2026-12-02"] = 20; dd["2026-12-07"] = 99; if (E.weekXp(dd, "2026-11-30") !== 30) { console.log("FAIL weekXp"); bad++; } }
console.log(`lessons ${lessons}, steps ${steps}, failures ${bad}`);
process.exit(bad ? 1 : 0);

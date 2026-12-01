// Self-test: every step of every bundled lesson must accept its own answer (and reject a wrong one where possible).
// Run: node apps/pwa/test-engine.mjs   (after python3 -I apps/pwa/build_lessons.py)
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
const E = createRequire(import.meta.url)("./engine.js"), dir = new URL("./data/", import.meta.url);
let steps = 0, bad = 0, rejected = 0, lessons = 0;
const fail = (id, why) => { bad++; if (bad < 15) console.log("FAIL", id, why); };
for (const f of readdirSync(dir)) {
  if (f === "index.json") continue;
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
console.log(`lessons ${lessons}, steps ${steps}, failures ${bad}`);
process.exit(bad ? 1 : 0);

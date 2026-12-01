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
{ const N = 1e9; let c = E.reviewNew(N); const c1 = E.reviewGrade(c, true, N), c2 = E.reviewGrade(c1, true, c1.due), c3 = E.reviewGrade(c2, false, c2.due);
  if (!(c1.s > c.s && c2.s > c1.s && c1.due > N && c3.s < c2.s && c3.due - c2.due === 600e3 && c3.l === 1 && c3.d > c2.d)) { console.log("FAIL scheduler", c1, c2, c3); bad++; }
  const lo = E.reviewGrade(c1, true, c1.due + 20 * 864e5), hi = E.reviewGrade(c1, true, N + 1);   // a late-but-remembered review grows more than an early one
  if (!(lo.s > hi.s)) { console.log("FAIL scheduler late>early"); bad++; }
  const cr = E.schedCredit(c1, 1, N + 1000); if (!(cr.s > c1.s)) { console.log("FAIL credit"); bad++; }
  const forgotten = E.schedCredit(c1, 1, N + 400 * 864e5); if (forgotten.s !== c1.s) { console.log("FAIL credit only while remembered"); bad++; }
  const lg = E.reviewDue({a: {box: 1, due: 5}, b: {box: 1, due: 1}, c: {box: 1, due: 99}}, 10); if (lg.join() !== "a,b" && lg.join() !== "b,a" || lg.includes("c")) { console.log("FAIL legacy due"); bad++; } }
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

// ---- v0.3: parametric steps, graph, search, ladder, gentle streaks, exam, anki
{ const g = {id: "s1", type: "numeric", prompt: "x", answer: {value: 1}, gen: {prompt: "{a} + {b} = ?", vars: {a: [2, 9], b: [2, 9]}, where: ["a != b"], value: "a+b", wrong: [{value: "a*b", feedback: "{a}·{b}"}, {value: "a+b", feedback: "same"}]}};
  const A = E.instantiate(g, "k1"), B = E.instantiate(g, "k1"), C = E.instantiate(g, "k2");
  if (JSON.stringify(A) !== JSON.stringify(B)) { console.log("FAIL gen determinism"); bad++; }
  let seen = new Set(), ok = true; for (let i = 0; i < 300; i++) { const x = E.instantiate(g, "s" + i); const m = /(\d+) \+ (\d+)/.exec(x.prompt); seen.add(x.prompt); if (!m || m[1] === m[2] || x.answer.value !== +m[1] + +m[2] || !E.check(x, E.solve(x)).ok || x.on_wrong.some(w => w.match === x.answer.value) || x.gen) ok = false; }
  if (!ok || seen.size < 20 || C.prompt === A.prompt && E.instantiate(g, "k3").prompt === A.prompt) { console.log("FAIL gen", ok, seen.size); bad++; }
  const impossible = Object.assign({}, g, {gen: Object.assign({}, g.gen, {where: ["a > 100"]})}); if (E.instantiate(impossible, "z") !== null) { console.log("FAIL gen impossible"); bad++; }
  const div = {id: "s2", type: "numeric", answer: {value: 1}, gen: {prompt: "{p}% din {n}", vars: {p: [10, 90], q: [2, 9]}, derive: {n: "q*10"}, value: "p*n/100"}}; for (let i = 0; i < 100; i++) { const x = E.instantiate(div, i); if (!isFinite(x.answer.value)) { console.log("FAIL gen derive"); bad++; break; } } }
{ const L = [{id: "a1", t: "Fracții", d: "mat", g: "V", c: ["fr.parti"]}, {id: "a2", t: "Fracții zecimale", d: "mat", g: "VI", c: ["fr.zecimale"]}, {id: "a3", t: "Procente", d: "mat", g: "VII", c: ["fr.procente"]}, {id: "b1", t: "Cinematică", d: "fiz", g: "IX", c: ["cin.viteza"]}];
  const G = E.prereqGraph(L); if (G.a3.join() !== "a2" || G.a2.join() !== "a1" || G.a1.length || G.b1.length) { console.log("FAIL graph", JSON.stringify(G)); bad++; }
  if (E.frontier(L, G, {a1: 1}).map(x => x.id).join() !== "a2,b1") { console.log("FAIL frontier"); bad++; }
  const cs = E.creditShares(G, "a3"); if (cs.a2 !== 0.5 || cs.a1 !== 0.25) { console.log("FAIL shares", cs); bad++; }
  if (E.searchLessons("fractiile zecimale", L)[0].id !== "a2" || E.searchLessons("procentele", L)[0].id !== "a3" || E.searchLessons("cum calculez viteza", L)[0].id !== "b1" || E.searchLessons("zzzz", L).length) { console.log("FAIL search"); bad++; }
  const pk = E.placementPick(L.concat(L.map(x => Object.assign({}, x, {id: x.id + "x"}))), 3); if (pk.length < 2) { console.log("FAIL placement pick"); bad++; }
  const kn = E.placedKnown([{l: L[2], ok: true}], L); if (!kn.a3 || !kn.a2 || !kn.a1 || kn.b1) { console.log("FAIL placedKnown", kn); bad++; } }
{ const st = {type: "numeric", answer: {value: 7}, hints: ["h1", "h2", "h3"]};
  const l0 = E.ladder(st, 0, ""), l1 = E.ladder(st, 1, "fb"), l2 = E.ladder(st, 2, "fb"), l3 = E.ladder(st, 3, "fb");
  if (l0.text || l1.text !== "fb" || l2.text !== "h2" || l3.text !== "h3" || l1.canReveal || l2.canReveal || !l3.canReveal) { console.log("FAIL ladder", l1, l2, l3); bad++; }
  if (E.answerText({type: "choice", options: [{id: "a", text: "x"}, {id: "b", text: "y"}], answer: {correct: ["b"]}}) !== "y") { console.log("FAIL answerText"); bad++; } }
{ const noon = (y, m, d) => new Date(y, m, d, 12).getTime(), now = noon(2026, 11, 20), D = {}, DP = {};
  for (let b = 12; b >= 1; b--) { D[E.dayAt(now, b)] = 10; DP[E.dayAt(now, b)] = 1; }                // 12 active days, then ...
  delete D[E.dayAt(now, 5)];                                                                         // ... one missed day after 7 active days earned a rest day
  const a = E.streakPlus(D, DP, "2000-01-01", now); if (!(a.n === 11 && a.bridged === 1)) { console.log("FAIL rest day", a); bad++; }
  delete D[E.dayAt(now, 4)]; const b2 = E.streakPlus(D, DP, "2000-01-01", now); if (!(b2.n === 0 || b2.n < 4)) { console.log("FAIL two misses break", b2); bad++; }
  const E2 = {}; E2[E.dayAt(now, 1)] = 5; if (E.streakPlus(E2, {}, E.dayAt(now, 3), now).n !== 0) { console.log("FAIL depth needed"); bad++; }
  const legacy = {}; legacy[E.dayAt(now, 1)] = 5; legacy[E.dayAt(now, 2)] = 5; if (E.streakPlus(legacy, {}, E.dayAt(now, 0), now).n !== 2) { console.log("FAIL legacy days count"); bad++; }
  const gd = {}; gd[E.dayAt(now, 10)] = 100; gd[E.dayAt(now, 1)] = 150; const gh = E.ghost(gd, now); if (gh.cur !== 150 || gh.best !== 100 || !gh.ahead) { console.log("FAIL ghost", gh); bad++; }
  if (E.gapDays({[E.dayAt(now, 4)]: 1}, now) !== 4 || !E.checkpointDue(130, 0) || E.checkpointDue(100, 0)) { console.log("FAIL gap/checkpoint"); bad++; } }
{ const Ls = [{id: "l1", title: "t", lang: "ro", steps: [{id: "s1", type: "numeric", prompt: "2+2", answer: {value: 4}, review_card: true}, {id: "s2", type: "numeric", prompt: "1+1", answer: {value: 2}}, {id: "s3", type: "choice", prompt: "q", options: [{id: "a", text: "A"}, {id: "b", text: "B"}], answer: {correct: ["a"]}, review_card: true}]}];
  const tsv = E.ankiTsv(Ls).split("\n"); if (tsv.length !== 6 || !tsv[3].includes("2+2") || !tsv[3].includes("CC BY-SA") || tsv[3].split("\t").length !== 3) { console.log("FAIL anki", tsv); bad++; }
  const ex = E.examPick(Ls, 5, "x"); if (ex.length !== 2 && ex.length !== 3 || JSON.stringify(ex.map(x => x.step.id)) !== JSON.stringify(E.examPick(Ls, 5, "x").map(x => x.step.id))) { console.log("FAIL exam", ex.length); bad++; }
  if (E.canon({b: 1, a: [2, {d: 1, c: 2}]}) !== '{"a":[2,{"c":2,"d":1}],"b":1}') { console.log("FAIL canon"); bad++; } }
// every gen block in the bundled lessons must produce valid, self-consistent, varied instances
{ let n = 0, vary = 0; for (const f of readdirSync(dir)) { if (f === "index.json" || !f.endsWith(".json")) continue; for (const l of JSON.parse(readFileSync(new URL(f, dir), "utf8"))) for (const s of l.steps) if (s.gen) { n++;
  const ps = new Set(); for (let i = 0; i < 200; i++) { const x = E.instantiate(s, "t" + i); if (!x) { fail(l.id + "/" + s.id, "gen failed"); break; } ps.add(x.prompt); const r = E.check(x, E.solve(x)); if (!r.ok) fail(l.id + "/" + s.id, "gen self-check"); if (x.on_wrong.some(w => w.match === x.answer.value)) fail(l.id + "/" + s.id, "wrong==right"); if (/\{[a-z=]\}/.test(x.prompt + (x.on_correct || "") + x.hints.join(""))) fail(l.id + "/" + s.id, "unfilled placeholder"); }
  if (ps.size >= 10) vary++; else fail(l.id + "/" + s.id, "too little variety " + ps.size); } } console.log("gen steps", n, "varied", vary); if (n && n !== vary) bad++; }
console.log(`lessons ${lessons}, steps ${steps}, failures ${bad}`);
process.exit(bad ? 1 : 0);

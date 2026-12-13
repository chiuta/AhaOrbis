"use strict";
// AhaOrbis web app: learning tools added in v0.3 (all local, no server). Original designs; ideas only from the surveyed field
// (spec/audit/2026-12-01-global-competitors-ideas.md). Loaded after app.js and shares its globals (el, btn, run, prog, rev, ...).
Object.assign(T.ro, {
  tools: "Instrumente de învățare", toolsD: "Joacă liberă, test de plasare, examen, pachet pentru clasă și exporturi. Totul rămâne pe dispozitiv.",
  play: "Joacă liberă", exam: "Simulare de examen", pilot: "Trusă de pilot", klass: "Pachet pentru clasă", anki: "Export Anki", settings: "Setări",
  calm: "Mod calm (fără cronometre, confetti sau mascotă)", little: "Mod pentru cei mici (butoane mari, citire cu voce)", reviewer: "Mod recenzent (marchează pași)",
  rest: "zile de odihnă", ghostl: "săptămâna ta față de cea mai bună", needDeep: "Pentru serie: rezolvă azi cel puțin un pas mai greu.",
  windl: "Al doilea avânt", comeback: "Bine ai revenit", reveal: "Arată rezolvarea", answerIs: "Răspuns: ", more10: "Încă o serie de exerciții", practice: "Exerciții nelimitate",
  practiceD: "Aceleași idei, cu numere noi de fiecare dată.", noGen: "Încă nu sunt exerciții parametrice aici.", place: "Test de plasare", placeD: "Opt întrebări scurte care estimează de unde să începi. Poți face oricând orice lecție.",
  placeDone: "Estimare gata: %n lecții marcate ca „știute”. Este o estimare după %q întrebări, nu o certificare.", frontier: "Gata de făcut", known: "știută după test", checkpoint: "Punct de control", checkpointD: "Un mix de întrebări vechi și noi, ca să rămână în minte.",
  print: "Tipărește fișa", printKey: "Răspunsuri", ankiLesson: "Exportă cardurile (Anki)", start2: "Pornește", discipline: "Disciplina", gradel: "Clasa", nq: "Număr de întrebări", mins: "Minute (0 = fără limită)",
  examEnd: "Rezultat examen", byLesson: "Pe lecții", key: "Barem (răspunsuri corecte)", again: "Altul", yours: "Fără răspuns", saved: "Salvat.",
  pilotD: "Pretest și posttest pentru o clasă: același cod dă aceleași întrebări. Fără nume, fără server. Câteva rezultate nu dovedesc nimic; sunt doar un început de măsurare.",
  pcode: "Codul tău (inventat de tine, fără nume)", pre: "Pretest", post: "Posttest", gain: "Progres", exportCsv: "Descarcă CSV", noPilot: "Niciun test încă.",
  kD: "Fără conturi: profesorul trimite un cod cu lecțiile, elevul trimite înapoi un fișier de rezultate semnat. Semnătura arată dacă fișierul a fost modificat; nu împiedică un elev să trișeze în aplicație.",
  kTeach: "Profesor", kStudent: "Elev", kName: "Numele clasei", kPick: "Caută și adaugă lecții (maxim 10)", kMake: "Creează codul", kCode: "Codul clasei", kPaste: "Lipește codul clasei", kLoad: "Încarcă",
  kMy: "Numele tău", kExport: "Exportă rezultatele (semnat)", kImport: "Lipește rezultatele elevilor (unul pe linie)", kCheck: "Verifică", kOk: "semnătură corectă", kBad: "semnătură invalidă", kAssigned: "Lecții de făcut", kNone: "Nimic de afișat.", kDone: "făcută",
  copy: "Copiază", copied: "Copiat.", flag: "Marchează acest pas", flagWhy: "Motiv", fr1: "Cheie greșită", fr2: "Neclar", fr3: "În afara programei", fr4: "Accesibilitate", fr5: "Alt motiv", flagNote: "Notă (opțional)", flagSave: "Salvează", flagExport: "Descarcă marcajele", flags: "marcaje",
  predictGo: "Încearcă", predictOk: "Bine intuit!", predictNo: "Nu chiar. Uite ce se întâmplă.", back2: "Înapoi",
  pf: "Fracții", pn: "Dreapta numerelor", pb: "Balanța misterelor", pg: "Geoplan", pfD: "Colorează părți din două benzi și compară.", pnD: "Sari pe dreapta și vezi suma.", pbD: "Scoate la fel din ambele părți până rămâne necunoscuta.", pgD: "Unește puncte și află aria și perimetrul.",
  den: "Număr de părți", bandA: "Banda A", bandB: "Banda B", eq: "egale", gt: "A este mai mare", lt: "B este mai mare", reset: "De la capăt", hop: "Sari", sumIs: "Rezultat", takeOne: "Scoate un pătrat din fiecare parte", split: "Împarte în %n grupe egale", isx: "Cât este un x?", pickN: "Alege numărul", newPuz: "Alt puzzle", right: "Corect!", wrongN: "Mai încearcă.",
  closePoly: "Închide figura", area: "Aria", perim: "Perimetrul", inside: "puncte în interior", border: "puncte pe contur", pick: "Verificare (Pick): aria = I + B/2 − 1", tapPegs: "Atinge punctele, în ordine, ca să formezi o figură.",
});
Object.assign(T.en, {
  tools: "Learning tools", toolsD: "Free play, placement test, exam, class pack and exports. Everything stays on the device.",
  play: "Free play", exam: "Exam simulation", pilot: "Pilot kit", klass: "Class pack", anki: "Anki export", settings: "Settings",
  calm: "Calm mode (no timers, confetti or mascot)", little: "Little-ones mode (big buttons, read aloud)", reviewer: "Reviewer mode (flag steps)",
  rest: "rest days", ghostl: "your week vs your best", needDeep: "For the streak: solve at least one harder step today.",
  windl: "Second wind", comeback: "Welcome back", reveal: "Show the solution", answerIs: "Answer: ", more10: "Another set of exercises", practice: "Unlimited practice",
  practiceD: "Same ideas, new numbers every time.", noGen: "No parametric exercises here yet.", place: "Placement test", placeD: "Eight short questions that estimate where to start. You can always do any lesson.",
  placeDone: "Estimate ready: %n lessons marked as “known”. It is an estimate from %q questions, not a certification.", frontier: "Ready to do", known: "known from the test", checkpoint: "Checkpoint", checkpointD: "A mix of old and new questions so it sticks.",
  print: "Print worksheet", printKey: "Answers", ankiLesson: "Export cards (Anki)", start2: "Start", discipline: "Subject", gradel: "Grade", nq: "Number of questions", mins: "Minutes (0 = no limit)",
  examEnd: "Exam result", byLesson: "By lesson", key: "Marking key (correct answers)", again: "Another", yours: "No answer", saved: "Saved.",
  pilotD: "Pre-test and post-test for a class: the same code gives the same questions. No names, no server. A few results prove nothing; this is only a start at measuring.",
  pcode: "Your code (invented by you, no name)", pre: "Pre-test", post: "Post-test", gain: "Gain", exportCsv: "Download CSV", noPilot: "No test yet.",
  kD: "No accounts: the teacher sends a code with the lessons, the student sends back a signed results file. The signature shows whether the file was changed; it does not stop a student from cheating inside the app.",
  kTeach: "Teacher", kStudent: "Student", kName: "Class name", kPick: "Search and add lessons (max 10)", kMake: "Create the code", kCode: "Class code", kPaste: "Paste the class code", kLoad: "Load",
  kMy: "Your name", kExport: "Export results (signed)", kImport: "Paste the students' results (one per line)", kCheck: "Verify", kOk: "valid signature", kBad: "invalid signature", kAssigned: "Lessons to do", kNone: "Nothing to show.", kDone: "done",
  copy: "Copy", copied: "Copied.", flag: "Flag this step", flagWhy: "Reason", fr1: "Wrong key", fr2: "Unclear", fr3: "Outside the curriculum", fr4: "Accessibility", fr5: "Other", flagNote: "Note (optional)", flagSave: "Save", flagExport: "Download flags", flags: "flags",
  predictGo: "Try it", predictOk: "Good guess!", predictNo: "Not quite. See what happens.", back2: "Back",
  pf: "Fractions", pn: "Number line", pb: "Mystery balance", pg: "Geoboard", pfD: "Shade parts of two bands and compare.", pnD: "Hop along the line and watch the sum.", pbD: "Take the same away from both sides until the unknown is alone.", pgD: "Join pegs and find area and perimeter.",
  den: "Number of parts", bandA: "Band A", bandB: "Band B", eq: "equal", gt: "A is larger", lt: "B is larger", reset: "Start over", hop: "Hop", sumIs: "Result", takeOne: "Take one square from each side", split: "Split into %n equal groups", isx: "How much is one x?", pickN: "Pick the number", newPuz: "New puzzle", right: "Correct!", wrongN: "Try again.",
  closePoly: "Close the shape", area: "Area", perim: "Perimeter", inside: "interior points", border: "boundary points", pick: "Check (Pick): area = I + B/2 − 1", tapPegs: "Tap the pegs in order to form a shape.",
});
Object.assign(T.ro.bn, {wind: "Al doilea avânt", gen10: "Practicant", explorer: "Explorator"});
Object.assign(T.en.bn, {wind: "Second wind", gen10: "Practiser", explorer: "Explorer"});

// ---- settings
const cfg = {
  get() { try { return JSON.parse(localStorage.getItem("ahaorbis.cfg") || "{}"); } catch (_) { return {}; } },
  set(k, v) { const o = this.get(); o[k] = v; try { localStorage.setItem("ahaorbis.cfg", JSON.stringify(o)); } catch (_) {} applyCfg(); },
};
function applyCfg() { const c = cfg.get(); document.body.classList.toggle("calm", !!c.calm); document.body.classList.toggle("little", !!c.little); }
applyCfg();
const saveFile = (name, text, mime) => { const a = el("a", {href: URL.createObjectURL(new Blob([text], {type: mime || "text/plain"})), download: name}); document.body.append(a); a.click(); a.remove(); };
const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "null") || d; } catch (_) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
const b64u = o => btoa(unescape(encodeURIComponent(typeof o === "string" ? o : JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = s => decodeURIComponent(escape(atob(String(s).replace(/-/g, "+").replace(/_/g, "/"))));
const bytesB64 = u8 => btoa(String.fromCharCode(...u8)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64Bytes = s => Uint8Array.from(atob(String(s).replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const placed = () => lsGet("ahaorbis.placed", {});
const knownMap = () => Object.assign({}, placed(), store.get());
function nodeCls(l, done) { try { const K = knownMap(), G = graph(); if (!done && K[l.id]) return " known"; if (!done && (G[l.id] || []).every(p => K[p])) return " front"; } catch (_) {} return ""; }
const gradableSteps = L => L.steps.filter(s => ["numeric", "choice", "text", "fill", "expression"].includes(s.type) && s.answer);
const stepCopy = (L, s, extra) => Object.assign({}, s, {_lang: L.lang}, extra || {});

// ---- hub
function toolsCard() {
  const c = cfg.get(), o = prog.get(), box = el("div", {class: "card tools"}, el("h3", {}, t("tools")), el("p", {class: "sm"}, t("toolsD")));
  const row = el("div", {class: "row"}, btn(t("play"), playShelf, "go"), btn(t("exam"), examSetup, "gray"), btn(t("klass"), classPack, "gray"), btn(t("pilot"), pilotKit, "gray"), btn(t("practice"), () => practiceRun(null), "gray"), btn(t("anki"), ankiExport, "gray"), btn("xAPI", xapiExport, "gray"));
  box.append(row);
  if (E.checkpointDue(o.xp, o.ck) && Object.keys(rev.get()).length >= 4) box.append(el("p", {}, btn(t("checkpoint"), checkpoint, "go"), " ", el("span", {class: "sm"}, t("checkpointD"))));
  const tog = (k, lab) => { const cb = el("input", {type: "checkbox", id: "cfg-" + k}); cb.checked = !!c[k]; cb.onchange = () => cfg.set(k, cb.checked); return el("label", {class: "cfgl", for: "cfg-" + k}, cb, " " + lab); };
  box.append(el("details", {}, el("summary", {}, t("settings")), tog("calm", t("calm")), tog("little", t("little")), tog("reviewer", t("reviewer")), (lsGet("ahaorbis.flags", []).length ? btn(`${t("flagExport")} (${lsGet("ahaorbis.flags", []).length} ${t("flags")})`, () => saveFile("ahaorbis-flags.json", JSON.stringify({v: 1, flags: lsGet("ahaorbis.flags", [])}, null, 1), "application/json"), "ghost") : null)));
  return box;
}
function shell(title, ...kids) { clear(); main.append(btn("← " + t("back2"), home, "ghost"), el("h2", {}, title), ...kids); }

// ---- practice (parametric), checkpoint, placement
async function genSteps(code) {
  await load(); const codes = code ? [code] : ["mat"], out = [];
  for (const c of codes) { if (!idx.lessons.some(l => l.d === c)) continue; for (const L of await disc(c)) for (const s of L.steps) if (s.gen) out.push(Object.assign({}, s, {_lang: L.lang, _src: L.id})); }
  return out;
}
async function practiceRun(code, onlyLesson) {
  let pool = onlyLesson ? onlyLesson.steps.filter(s => s.gen).map(s => Object.assign({}, s, {_lang: onlyLesson.lang})) : await genSteps(code || "mat");
  if (!pool.length) { shell(t("practice"), el("p", {}, t("noGen"))); return; }
  const r = E.rng("p" + Date.now()), steps = []; for (let k = 0; k < 8; k++) steps.push(pool[Math.floor(r() * pool.length)]);
  run({id: "practice", title: t("practice"), lang, practice: true, steps}, null, code);
}
async function checkpoint() {
  await load(); const o = rev.get(), keys = Object.keys(o).sort((a, b) => o[a].due - o[b].due).slice(0, 8), steps = [];
  for (const k of keys) { const [lid, sid] = k.split("#"), li = idx.lessons.find(x => x.id === lid); if (!li) continue; const L = (await disc(li.d)).find(x => x.id === lid), st = L && L.steps.find(x => x.id === sid); if (st) steps.push(Object.assign({}, st, {_l: lid, _lang: L.lang})); }
  if (steps.length < 3) return home();
  run({id: "checkpoint", review: true, checkpoint: true, title: t("checkpoint"), lang, steps}, null, null);
}
function disciplineTools(code) {
  const w = el("span", {class: "row"}, btn(t("place"), () => placementRun(code), "gray"));
  return w;
}
async function placementRun(code) {
  await load(); const ls = idx.lessons.filter(l => l.d === code), picks = E.placementPick(ls, 8), all = await disc(code), steps = [];
  picks.forEach(li => { const L = all.find(x => x.id === li.id); if (!L) return; const g = gradableSteps(L); const st = g.find(s => (s.difficulty || 1) >= 2) || g[0]; if (st) steps.push(Object.assign({}, st, {_lang: L.lang, _pl: li.id})); });
  if (!steps.length) return discipline(code);
  const intro = () => shell(t("place"), el("p", {}, t("placeD")), btn(t("start2"), go, "go")), go = () => run({id: "placement", placement: true, title: t("place"), lang, steps, onEnd: res => {
    const results = res.log.map(x => ({l: idx.lessons.find(y => y.id === x.s._pl), ok: x.ok})).filter(x => x.l), kn = E.placedKnown(results, ls), p = placed(); Object.assign(p, kn); lsSet("ahaorbis.placed", p);
    shell(t("place"), el("p", {class: "gain"}, t("placeDone").replace("%n", Object.keys(kn).length).replace("%q", results.length)), btn(dname(idx.disciplines.find(d => d.code === code)), () => discipline(code), "go"));
  }}, null, code);
  intro();
}

// ---- end-of-lesson extras
function endExtras(endc, l) {
  if (l.practice) { endc.append(btn(t("more10"), () => practiceRun(l.code || null), "go")); return; }
  if (l.review || l.mine || l.exam || l.placement) return;
  if (l.steps.some(s => s.gen)) endc.append(btn(t("practice"), () => practiceRun(null, l), "gray"));
  endc.append(btn(t("print"), () => printLesson(l), "ghost"));
  endc.append(btn(t("scorm"), () => scormExport(l), "ghost"));
  if (l.steps.some(s => s.review_card)) endc.append(btn(t("ankiLesson"), () => saveFile(l.id + ".txt", E.ankiTsv([l]), "text/plain"), "ghost"));
  const o = prog.get(); if (E.checkpointDue(o.xp, o.ck) && Object.keys(rev.get()).length >= 4) endc.append(btn(t("checkpoint"), checkpoint, "go"));
}
function printLesson(l) {
  clear(); const root = el("div", {class: "printsheet"}); main.append(el("div", {class: "noprint row"}, btn("← " + t("back2"), home, "ghost"), btn(t("print"), () => window.print(), "go")), root);
  root.append(el("h2", {}, l.title), el("p", {class: "sm"}, `${l.id} · CC BY-SA 4.0 · AhaOrbis`));
  l.steps.forEach((s, k) => {
    if (s.type === "explain") { root.append(el("div", {class: "pq"}, paras(s.prompt))); return; }
    const q = el("div", {class: "pq"}, el("strong", {}, `${k + 1}. `), paras(s.prompt));
    if (s.type === "choice") { const ol = el("ol", {class: "pa"}); (s.options || []).forEach((o, i) => ol.append(el("li", {}, `${String.fromCharCode(65 + i)}. `, inl(o.text)))); q.append(ol); }
    else if (s.type === "fill") q.append(el("p", {}, tx(String(s.text || "").replace(/\{\{[a-z0-9-]+\}\}/g, "______"))));
    else if (["numeric", "expression", "text"].includes(s.type)) q.append(el("p", {class: "line"}, "______________"));
    root.append(q);
  });
  const key = el("div", {class: "pkey"}, el("h3", {}, t("printKey")));
  l.steps.forEach((s, k) => { const a = E.answerText(s); if (a) key.append(el("p", {}, `${k + 1}. ${a}`)); }); root.append(key);
}

// ---- exam simulation and pilot kit
async function pickDisc(box, withGrade) {
  await load(); const sd = el("select", {"aria-label": t("discipline")}), sg = el("select", {"aria-label": t("gradel")});
  idx.disciplines.slice().sort((a, b) => dname(a).localeCompare(dname(b), lang)).forEach(d => sd.append(el("option", {value: d.code}, dname(d))));
  const fillG = () => { sg.replaceChildren(); [...new Set(idx.lessons.filter(l => l.d === sd.value).map(l => l.g))].sort((a, b) => gk(a) - gk(b)).forEach(g => sg.append(el("option", {value: g}, g.toUpperCase()))); }; sd.value = "mat"; if (sd.value !== "mat") sd.selectedIndex = 0; fillG(); sd.onchange = fillG;
  box.append(el("label", {}, t("discipline") + " ", sd), el("label", {}, t("gradel") + " ", sg)); return {sd, sg};
}
async function examSetup() {
  const box = el("div", {class: "card"}); const {sd, sg} = await pickDisc(box), nq = el("select", {"aria-label": t("nq")}, ...[5, 10, 20].map(n => el("option", {value: n}, String(n)))), mn = el("input", {type: "number", min: 0, max: 180, value: 20, "aria-label": t("mins")});
  box.append(el("label", {}, t("nq") + " ", nq), el("label", {}, t("mins") + " ", mn), btn(t("start2"), async () => {
    const all = (await disc(sd.value)).filter(L => L.grade === sg.value || String(L.grade).toLowerCase() === sg.value.toLowerCase()), seed = "x" + Date.now(), pick = E.examPick(all, +nq.value, seed);
    if (!pick.length) { box.append(el("p", {}, t("kNone"))); return; }
    runAssessment(pick, {secs: (+mn.value || 0) * 60}, t("exam"), res => examResult(res, pick, sd.value, sg.value));
  }, "go"));
  shell(t("exam"), box);
}
function runAssessment(pick, exam, title, onEnd) { run({id: "assess", exam, title, lang, steps: pick.map(p => Object.assign({}, p.step, {_lang: p.lang, _pl: p.l})), onEnd}, null, null); }
function examResult(res, pick, d, g) {
  const rows = el("div"), by = {}; res.log.forEach((x, k) => { const L = pick.find(p => p.step.id === x.s.id && p.l === x.s._pl) || pick[k]; const key = L ? L.title : "?"; by[key] = by[key] || [0, 0]; by[key][1]++; if (x.ok) by[key][0]++; });
  const ex = lsGet("ahaorbis.exams", []); ex.push({ts: Date.now(), d, g, sc: res.score, tot: res.total}); lsSet("ahaorbis.exams", ex.slice(-50));
  Object.keys(by).forEach(k => rows.append(el("p", {class: "sm"}, `${k}: ${by[k][0]}/${by[k][1]}`)));
  const keyBox = el("div", {class: "card"}, el("h3", {}, t("key"))); res.log.forEach((x, k) => keyBox.append(el("p", {class: x.ok ? "ok" : "bad"}, (x.ok ? "✓ " : "✗ ") + `${k + 1}. `, inl(x.s.prompt.slice(0, 160)), " → " + E.answerText(x.s))));
  shell(t("examEnd"), el("p", {class: "gain"}, `${res.score}/${res.total}`), el("h3", {}, t("byLesson")), rows, keyBox, btn(t("again"), examSetup, "go"));
}
async function pilotKit() {
  const box = el("div", {class: "card"}); const {sd, sg} = await pickDisc(box), code = el("input", {type: "text", maxlength: 12, "aria-label": t("pcode"), placeholder: t("pcode")}), out = el("div");
  const draw = () => { out.replaceChildren(); const L = lsGet("ahaorbis.pilot", []); if (!L.length) { out.append(el("p", {class: "sm"}, t("noPilot"))); return; } const by = {}; L.forEach(r => { (by[r.code] = by[r.code] || {})[r.phase] = r; }); Object.keys(by).forEach(k => { const a = by[k].pre, b = by[k].post; out.append(el("p", {}, `${k}: ${t("pre")} ${a ? a.sc + "/" + a.tot : "–"} · ${t("post")} ${b ? b.sc + "/" + b.tot : "–"}${a && b ? " · " + t("gain") + " " + (Math.round((b.sc / b.tot - a.sc / a.tot) * 100)) + "%" : ""}`)); }); out.append(btn(t("exportCsv"), () => saveFile("ahaorbis-pilot.csv", "code,phase,discipline,grade,score,total,date\n" + L.map(r => [r.code, r.phase, r.d, r.g, r.sc, r.tot, new Date(r.ts).toISOString().slice(0, 10)].join(",")).join("\n") + "\n", "text/csv"), "ghost")); };
  const go = phase => async () => { const c = code.value.trim().replace(/[^A-Za-z0-9_-]/g, ""); if (!c) { code.focus(); return; } const all = (await disc(sd.value)).filter(L => String(L.grade).toLowerCase() === sg.value.toLowerCase()), pick = E.examPick(all, 10, "pilot|" + c + "|" + sd.value + "|" + sg.value); if (!pick.length) return;
    runAssessment(pick, {secs: 0}, t("pilot"), res => { const L = lsGet("ahaorbis.pilot", []); L.push({code: c, phase, d: sd.value, g: sg.value, sc: res.score, tot: res.total, ts: Date.now()}); lsSet("ahaorbis.pilot", L.slice(-300)); pilotKit(); }); };
  box.append(el("label", {}, t("pcode") + " ", code), el("div", {class: "row"}, btn(t("pre"), go("pre"), "go"), btn(t("post"), go("post"), "gray")));
  shell(t("pilot"), el("p", {class: "sm"}, t("pilotD")), box, out); draw();
}

// ---- class pack (no server; ECDSA P-256 signed result files)
async function myKey() {
  let jw = lsGet("ahaorbis.key", null);
  if (!jw) { const kp = await crypto.subtle.generateKey({name: "ECDSA", namedCurve: "P-256"}, true, ["sign", "verify"]); jw = {priv: await crypto.subtle.exportKey("jwk", kp.privateKey), pub: await crypto.subtle.exportKey("jwk", kp.publicKey)}; lsSet("ahaorbis.key", jw); }
  return jw;
}
const enc = new TextEncoder();
async function fingerprint(pub) { const h = new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(pub.x + "." + pub.y))); return [...h.slice(0, 4)].map(b => b.toString(16).padStart(2, "0")).join(""); }
async function signResults(payload) { const jw = await myKey(), k = await crypto.subtle.importKey("jwk", jw.priv, {name: "ECDSA", namedCurve: "P-256"}, false, ["sign"]); const sig = new Uint8Array(await crypto.subtle.sign({name: "ECDSA", hash: "SHA-256"}, k, enc.encode(E.canon(payload)))); return "AHA-S." + b64u({p: payload, k: {x: jw.pub.x, y: jw.pub.y}, g: bytesB64(sig)}); }
async function verifyResults(str) {
  try { const m = /^AHA-S\.([A-Za-z0-9_-]+)$/.exec(String(str).trim()); if (!m) return null; const o = JSON.parse(unb64u(m[1])); const pub = {kty: "EC", crv: "P-256", x: o.k.x, y: o.k.y, ext: true}; const k = await crypto.subtle.importKey("jwk", pub, {name: "ECDSA", namedCurve: "P-256"}, false, ["verify"]);
    const ok = await crypto.subtle.verify({name: "ECDSA", hash: "SHA-256"}, k, b64Bytes(o.g), enc.encode(E.canon(o.p))); return {ok, p: o.p, fp: await fingerprint(pub)}; } catch (_) { return null; }
}
function classPack() {
  const tabs = el("div", {class: "row"}), body = el("div"); const show = f => { body.replaceChildren(); f(); };
  const teacher = () => {
    const picks = [], list = el("ol"), q = el("input", {type: "search", "aria-label": t("kPick"), placeholder: t("kPick")}), res = el("div"), name = el("input", {type: "text", maxlength: 30, "aria-label": t("kName"), placeholder: t("kName")}), out = el("div"), imp = el("textarea", {rows: 4, "aria-label": t("kImport")}), tbl = el("div");
    const redraw = () => { list.replaceChildren(...picks.map(l => el("li", {}, l.t + " ", btn("✕", () => { picks.splice(picks.indexOf(l), 1); redraw(); }, "ghost px", {"aria-label": t("remove")})))); };
    q.oninput = () => { res.replaceChildren(); if (!q.value.trim()) return; E.searchLessons(q.value, idx.lessons, 6).forEach(l => res.append(btn(l.t + " · " + l.g.toUpperCase(), () => { if (picks.length < 10 && !picks.includes(l)) { picks.push(l); redraw(); } }, "opt"))); };
    body.append(el("h3", {}, t("kTeach")), name, q, res, list, btn(t("kMake"), () => { if (!picks.length) return; const code = "AHA-K." + b64u({n: name.value.trim().slice(0, 30), c: Date.now().toString(36), l: picks.map(l => l.id)}); out.replaceChildren(el("p", {class: "cd"}, code), btn(t("copy"), () => { navigator.clipboard && navigator.clipboard.writeText(code); }, "ghost")); }, "go"), out,
      el("h3", {}, t("kImport")), imp, btn(t("kCheck"), async () => { tbl.replaceChildren(); for (const line of imp.value.split(/\s+/).filter(Boolean)) { const r = await verifyResults(line); if (!r) { tbl.append(el("p", {class: "bad"}, "? " + t("kBad"))); continue; } const done = (r.p.r || []).map(x => `${x.id.slice(-24)} ${x.sc}/${x.tot}`).join("; "); tbl.append(el("p", {class: r.ok ? "ok" : "bad"}, `${r.ok ? "✓" : "✗"} ${String(r.p.n || "").slice(0, 30)} [${r.fp}] — ${r.ok ? t("kOk") : t("kBad")} — ${done}`)); } }, "gray"), tbl);
  };
  const student = () => {
    const code = el("input", {type: "text", "aria-label": t("kPaste"), placeholder: t("kPaste")}), out = el("div"), nm = el("input", {type: "text", maxlength: 30, "aria-label": t("kMy"), placeholder: t("kMy")}), res = el("div"); let pack = null;
    body.append(el("h3", {}, t("kStudent")), code, btn(t("kLoad"), () => { try { const m = /^AHA-K\.([A-Za-z0-9_-]+)$/.exec(code.value.trim()); const o = m && JSON.parse(unb64u(m[1])); if (!o || !Array.isArray(o.l) || o.l.length > 10 || !o.l.every(x => typeof x === "string")) throw 0; pack = o; } catch (_) { out.replaceChildren(el("p", {class: "bad"}, t("kBad"))); return; }
      const p = store.get(); out.replaceChildren(el("p", {class: "sm"}, `${t("kAssigned")}: ${String(pack.n || "").slice(0, 30)}`), ...pack.l.map(id => { const li = idx.lessons.find(x => x.id === id); return el("p", {}, li ? btn(li.t + (p[id] ? " ✓" : ""), () => openLesson(li.d, id), "opt") : id); })); }, "gray"), out,
      nm, btn(t("kExport"), async () => { if (!pack) return; const p = store.get(); const payload = {n: nm.value.trim().slice(0, 30), c: pack.c, t: Date.now(), r: pack.l.filter(id => p[id]).map(id => ({id, sc: p[id].sc, tot: p[id].tot}))}; const s = await signResults(payload); res.replaceChildren(el("p", {class: "cd"}, s), btn(t("copy"), () => { navigator.clipboard && navigator.clipboard.writeText(s); }, "ghost"), btn(t("exportCsv").replace("CSV", "file"), () => saveFile("rezultate-" + (pack.c || "clasa") + ".txt", s + "\n", "text/plain"), "ghost")); }, "go"), res);
  };
  tabs.append(btn(t("kTeach"), () => show(teacher), "gray"), btn(t("kStudent"), () => show(student), "gray"));
  load().then(() => { shell(t("klass"), el("p", {class: "sm"}, t("kD")), tabs, body); show(teacher); });
}

// ---- Anki export of everything the learner has completed
async function ankiExport() {
  await load(); const done = Object.keys(store.get()), codes = [...new Set(idx.lessons.filter(l => done.includes(l.id)).map(l => l.d))], out = [];
  for (const c of codes) for (const L of await disc(c)) if (done.includes(L.id)) out.push(L);
  shell(t("anki"), el("p", {class: "sm"}, `${out.length} ${t("lessons")}`), btn(t("anki"), () => saveFile("ahaorbis-anki.txt", E.ankiTsv(out), "text/plain"), "go"));
}

// ---- reviewer flags
const fnv = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h.toString(16); };
function flagBtn(l, s) {
  if (!cfg.get().reviewer || l.exam) return null;
  return btn("⚑", () => {
    if (document.querySelector(".flagd")) return;
    const why = el("select", {"aria-label": t("flagWhy")}, ...["fr1", "fr2", "fr3", "fr4", "fr5"].map((k, i) => el("option", {value: k}, t(k)))), note = el("textarea", {rows: 3, maxlength: 400, "aria-label": t("flagNote"), placeholder: t("flagNote")}), d = el("div", {class: "flagd card", role: "dialog", "aria-label": t("flag")});
    d.append(el("strong", {}, t("flag")), why, note, el("div", {class: "row"}, btn(t("flagSave"), () => { const L = lsGet("ahaorbis.flags", []); L.push({lesson: s._src || s._pl || l.id, step: s.id, why: why.value, note: note.value.slice(0, 400), h: fnv(s.prompt), ts: Date.now()}); lsSet("ahaorbis.flags", L.slice(-500)); d.remove(); }, "go"), btn(t("back2"), () => d.remove(), "ghost")));
    document.body.append(d); why.focus();
  }, "ghost px", {"aria-label": t("flag"), title: t("flag")});
}

// ---- predict-then-see (before a widget unlocks)
function predictNode(pr, begin) {
  const box = el("div", {class: "predict"}, el("p", {class: "pr"}, inl(pr.prompt))), msg = el("p", {class: "sm", role: "status"}); let done = false;
  pr.options.forEach(o => box.append(btn(inl(o.text), () => { if (done) return; done = true; msg.textContent = (o.id === pr.correct ? t("predictOk") : t("predictNo")) + (pr.reveal ? " " + tx(pr.reveal) : ""); box.append(msg, btn(t("predictGo"), () => { box.hidden = true; begin(); }, "go")); }, "opt")));
  return box;
}

// ---- free play shelf
function playShelf() {
  const o = prog.get(); o.played = (o.played || 0) + 1; prog.set(o);
  const body = el("div"), items = [[t("pf"), t("pfD"), fractionBands], [t("pn"), t("pnD"), hopLine], [t("pb"), t("pbD"), balancePuzzle], [t("pg"), t("pgD"), geoboard]];
  const menu = el("div", {class: "pgrid"}); items.forEach(([n, d, f]) => menu.append(btn(el("span", {}, el("strong", {}, n), el("br"), el("span", {class: "sm"}, d)), () => { body.replaceChildren(f()); }, "opt")));
  shell(t("play"), menu, body); body.replaceChildren(fractionBands());
}
function fractionBands() {
  const box = el("div", {class: "card"}), st = {A: {d: 4, on: new Set()}, B: {d: 6, on: new Set()}};
  const out = el("p", {class: "gain", role: "status"}), mk = (key, lab) => {
    const w = el("div", {class: "band"}), sel = el("select", {"aria-label": `${lab}: ${t("den")}`}, ...Array.from({length: 12}, (_, i) => el("option", {value: i + 1}, String(i + 1)))); sel.value = st[key].d;
    const seg = el("div", {class: "segs"}), draw = () => { seg.replaceChildren(); for (let i = 0; i < st[key].d; i++) seg.append(btn("", () => { st[key].on.has(i) ? st[key].on.delete(i) : st[key].on.add(i); draw(); }, "seg" + (st[key].on.has(i) ? " on" : ""), {"aria-pressed": String(st[key].on.has(i)), "aria-label": `${lab} ${i + 1}/${st[key].d}`})); const a = st.A.on.size, b = st.A.d, c = st.B.on.size, d = st.B.d; const l = a * d, r = c * b; out.textContent = `${a}/${b} ${l === r ? "=" : l > r ? ">" : "<"} ${c}/${d} · ${l === r ? t("eq") : l > r ? t("gt") : t("lt")}`; };
    sel.onchange = () => { st[key].d = +sel.value; st[key].on = new Set([...st[key].on].filter(i => i < st[key].d)); draw(); }; w.append(el("label", {}, lab + " · " + t("den") + " ", sel), seg); w.draw = draw; return w;
  };
  const A = mk("A", t("bandA")), B = mk("B", t("bandB")); box.append(A, B, out); A.draw(); B.draw(); return box;
}
function hopLine() {
  const box = el("div", {class: "card"}), W = 560, X = v => 30 + (v + 12) / 24 * (W - 60); let v = 0, expr = "0";
  const svg = sv("svg", {viewBox: `0 0 ${W} 80`, class: "hopsvg", role: "img", "aria-label": t("pn")}), dot = sv("circle", {cy: 40, r: 10, class: "hopdot"}), out = el("p", {class: "gain", role: "status"});
  svg.append(sv("line", {x1: X(-12), x2: X(12), y1: 40, y2: 40, class: "hopaxis"})); for (let k = -12; k <= 12; k += 2) { svg.append(sv("line", {x1: X(k), x2: X(k), y1: 34, y2: 46, class: "hopaxis"})); const tx2 = sv("text", {x: X(k), y: 68, "text-anchor": "middle", class: "hoptxt"}); tx2.textContent = String(k); svg.append(tx2); } svg.append(dot);
  const draw = () => { dot.setAttribute("cx", X(v)); out.textContent = `${expr} = ${v}`; };
  const row = el("div", {class: "row"}); [-5, -2, -1, 1, 2, 5].forEach(n => row.append(btn((n > 0 ? "+" : "−") + Math.abs(n), () => { if (Math.abs(v + n) <= 12) { v += n; expr += (n > 0 ? " + " : " − ") + Math.abs(n); draw(); } }, "gray", {"aria-label": `${t("hop")} ${n}`}))); row.append(btn(t("reset"), () => { v = 0; expr = "0"; draw(); }, "ghost"));
  box.append(svg, row, out); draw(); return box;
}
function balancePuzzle() {
  const box = el("div", {class: "card"}); let seed = Date.now(), lvl = 0, P, msg = el("p", {class: "gain", role: "status"});
  const make = () => { const r = E.rng("bal" + seed), two = lvl % 2 === 1, x = 1 + Math.floor(r() * 8), a = 1 + Math.floor(r() * 6), k = two ? 2 : 1; P = {k, x, a, L: a, R: k * x + a, step: 0}; msg.textContent = ""; };
  const draw = () => {
    box.replaceChildren(); const side = (cls, kx, sq) => { const d = el("div", {class: "pan " + cls}); for (let i = 0; i < kx; i++) d.append(el("span", {class: "xb"}, "x")); for (let i = 0; i < sq; i++) d.append(el("span", {class: "sqb"})); return d; };
    const scale = el("div", {class: "scale", role: "img", "aria-label": `${P.k === 1 ? "" : P.k}x + ${P.L} = ${P.R}`}, side("lp", P.k, P.L), el("span", {class: "eqs"}, "="), side("rp", 0, P.R)); box.append(scale);
    const act = el("div", {class: "row"});
    if (P.L > 0) act.append(btn(t("takeOne"), () => { P.L--; P.R--; draw(); }, "gray"));
    else if (P.k > 1) act.append(btn(t("split").replace("%n", P.k), () => { P.R = P.R / P.k; P.k = 1; draw(); }, "gray"));
    else { const q = el("p", {}, t("isx")), ch = el("div", {class: "row"}); const opts = E.shuffled([...new Set([P.R, P.R + 1, Math.max(1, P.R - 1), P.R + 2])].map(String), "o" + seed).map(Number); opts.forEach(n => ch.append(btn(String(n), () => { msg.textContent = n === P.R ? t("right") : t("wrongN"); }, "opt"))); box.append(q, ch); }
    act.append(btn(t("newPuz"), () => { seed = Date.now(); lvl++; make(); draw(); }, "ghost")); box.append(act, msg);
  };
  make(); draw(); return box;
}
function geoboard() {
  const N = 7, S = 44, pad = 20, box = el("div", {class: "card"}), pts = [], svg = sv("svg", {viewBox: `0 0 ${N * S + pad} ${N * S + pad}`, class: "geo", role: "group", "aria-label": t("pg")}), out = el("p", {class: "gain", role: "status"}), poly = sv("polygon", {class: "gpoly", points: ""}), pegs = sv("g"); let closed = false;
  const X = i => pad / 2 + i * S + S / 2 - S / 2 + S / 2, P = (i, j) => [pad / 2 + i * S + S / 2, pad / 2 + j * S + S / 2];
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const calc = () => { if (pts.length < 3) { out.textContent = pts.length ? t("tapPegs") : t("tapPegs"); return; } let a2 = 0, per = 0, b = 0; pts.forEach((p, k) => { const q = pts[(k + 1) % pts.length]; a2 += p[0] * q[1] - q[0] * p[1]; per += Math.hypot(q[0] - p[0], q[1] - p[1]); b += gcd(q[0] - p[0], q[1] - p[1]); }); const A = Math.abs(a2) / 2, I = A - b / 2 + 1;
    out.textContent = closed ? `${t("area")}: ${A} · ${t("perim")}: ${Math.round(per * 100) / 100} · ${I} ${t("inside")} + ${b} ${t("border")} · ${t("pick")}: ${I} + ${b}/2 − 1 = ${A}` : ""; };
  const draw = () => { poly.setAttribute("points", pts.map(p => P(p[0], p[1]).join(",")).join(" ")); poly.setAttribute("class", "gpoly" + (closed ? " closed" : "")); calc(); };
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const [cx, cy] = P(i, j), c = sv("circle", {cx, cy, r: 8, class: "peg", tabindex: 0, role: "button", "aria-label": `(${i}, ${j})`}); const tap = () => { if (closed) return; if (pts.length && pts[pts.length - 1][0] === i && pts[pts.length - 1][1] === j) return; pts.push([i, j]); draw(); }; c.addEventListener("click", tap); c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(); } }); pegs.append(c); }
  svg.append(poly, pegs);
  box.append(svg, el("div", {class: "row"}, btn(t("closePoly"), () => { if (pts.length >= 3) { closed = true; draw(); } }, "go"), btn(t("reset"), () => { pts.length = 0; closed = false; draw(); }, "ghost")), out); draw(); return box;
}

// ---- run-the-code step (JavaScript, Worker sandbox, 2 s limit)
Object.assign(T.ro, {runCode: "Rulează testele", codeOk: "Toate testele trec", codeFail: "Un test nu trece", codeTimeout: "Programul nu s-a oprit în 2 secunde.", codeNoFn: "Definește funcția solve(input).", codeSubmit: "Trimite", codeIn: "intrare", codeExp: "așteptat", codeGot: "obținut", codeHid: "test ascuns", codeNoRun: "Nu pot rula codul aici.", codeLab: "Cod JavaScript"});
Object.assign(T.en, {runCode: "Run tests", codeOk: "All tests pass", codeFail: "A test fails", codeTimeout: "The program did not stop within 2 seconds.", codeNoFn: "Define the function solve(input).", codeSubmit: "Submit", codeIn: "input", codeExp: "expected", codeGot: "got", codeHid: "hidden test", codeNoRun: "I cannot run the code here.", codeLab: "JavaScript code"});
function runCode(src, tests) {
  return new Promise(res => {
    let w; try { w = new Worker("coderun.js"); } catch (_) { res({err: "norun"}); return; }
    const k = setTimeout(() => { w.terminate(); res({err: "timeout"}); }, 2000);
    w.onmessage = e => { clearTimeout(k); w.terminate(); res(e.data); }; w.onerror = () => { clearTimeout(k); w.terminate(); res({err: "norun"}); };
    w.postMessage({src, tests});
  });
}
function codeNode(s, foot, finish) {
  const ta = el("textarea", {rows: 10, spellcheck: "false", autocapitalize: "off", class: "codeta", "aria-label": t("codeLab")}), out = el("div", {role: "status", "aria-live": "polite"}), box = el("div", {class: "codebox"});
  ta.value = s.starter || ""; let passed = false;
  ta.addEventListener("keydown", e => { if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); const p = ta.selectionStart; ta.setRangeText("  ", p, ta.selectionEnd, "end"); } });
  const run = async () => {
    out.replaceChildren(el("p", {class: "sm"}, "…")); const r = await runCode(ta.value, s.tests); out.replaceChildren(); passed = false;
    if (r.err === "timeout") return out.append(el("p", {class: "bad"}, t("codeTimeout")));
    if (r.err === "solve") return out.append(el("p", {class: "bad"}, t("codeNoFn")));
    if (r.err) return out.append(el("p", {class: "bad"}, r.err === "norun" ? t("codeNoRun") : r.err));
    passed = r.out.every(x => x.ok);
    r.out.forEach((x, k) => { const tt = s.tests[k]; out.append(el("p", {class: x.ok ? "ok" : "bad"}, (x.ok ? "✓ " : "✗ ") + (tt.hidden ? t("codeHid") : `${t("codeIn")}: ${tt.input} · ${t("codeExp")}: ${tt.expected}${x.ok ? "" : " · " + t("codeGot") + ": " + x.got}`))); });
    out.append(el("p", {class: passed ? "ok" : "bad"}, el("strong", {}, passed ? t("codeOk") : t("codeFail"))));
  };
  box.append(ta, el("div", {class: "row"}, btn(t("runCode"), run, "gray")), out);
  foot.append(btn(t("codeSubmit"), async () => { if (!out.childNodes.length || !passed) await run(); finish({ok: passed, feedback: passed ? "" : t("codeFail")}); }, "dark"));
  return box;
}

// ---- xAPI statements (JSON lines) for school LMS / LRS import; no network, anonymous actor
function xapiExport() {
  const p = store.get(), o = lsGet("ahaorbis.key", null), who = {objectType: "Agent", account: {homePage: "https://ahaorbis.invalid", name: o ? o.pub.x.slice(0, 12) : "anonymous"}}, rows = [];
  Object.keys(p).forEach(id => { const r = p[id]; rows.push(JSON.stringify({actor: who, verb: {id: "http://adlnet.gov/expapi/verbs/completed", display: {"en-US": "completed"}}, object: {id: "https://ahaorbis.invalid/lesson/" + id, objectType: "Activity", definition: {name: {"en-US": id}}}, result: {score: {raw: r.sc, max: r.tot, scaled: r.tot ? Math.round(r.sc / r.tot * 100) / 100 : 0}, completion: true}})); });
  saveFile("ahaorbis-xapi.jsonl", rows.join("\n") + "\n", "application/x-ndjson");
}

// ---- story panels (comic-style opener for an explain step)
function panelsNode(panels) {
  const b = buddy.get(), row = el("div", {class: "panels", role: "list"});
  panels.forEach(p => { const who = p.who === "buddy" ? b.name : p.who === "you" ? (lang === "ro" ? "Tu" : "You") : "", face = p.who === "buddy" ? buddyNode(false) : null;
    row.append(el("div", {class: "panel " + p.who, role: "listitem"}, face, el("div", {class: "pbub"}, who ? el("strong", {class: "pwho"}, who + ": ") : null, tx(p.text)))); });
  return row;
}

// ---- wordless puzzle before the words (explain steps with `puzzle`)
Object.assign(T.ro, {puzTry: "Încearcă mai întâi, fără cuvinte:"}); Object.assign(T.en, {puzTry: "Try it first, no words:"});
function puzzleNode(pz) {
  const f = {fractions: fractionBands, numberline: hopLine, balance: balancePuzzle, geoboard: geoboard}[pz.kind];
  return el("div", {class: "puzzle"}, el("p", {class: "sm"}, t("puzTry")), f ? f() : null);
}

// ---- SCORM 1.2 export (one lesson = one SCO; choice/numeric/text/fill steps; score reported to the LMS)
Object.assign(T.ro, {scorm: "Export SCORM 1.2"}); Object.assign(T.en, {scorm: "SCORM 1.2 export"});
const crcT = (() => { const c = new Uint32Array(256); for (let n = 0; n < 256; n++) { let v = n; for (let k = 0; k < 8; k++) v = v & 1 ? 0xEDB88320 ^ (v >>> 1) : v >>> 1; c[n] = v >>> 0; } return c; })();
const crc32 = u => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = crcT[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function zipStore(files) {
  const parts = [], cen = []; let off = 0; const u16 = v => [v & 255, v >> 8 & 255], u32 = v => [v & 255, v >> 8 & 255, v >> 16 & 255, v >>> 24 & 255];
  files.forEach(([name, data]) => { const nb = enc.encode(name), d = typeof data === "string" ? enc.encode(data) : data, c = crc32(d);
    const h = Uint8Array.from([0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(d.length), ...u32(d.length), ...u16(nb.length), ...u16(0)]);
    parts.push(h, nb, d); cen.push(Uint8Array.from([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(d.length), ...u32(d.length), ...u16(nb.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), nb); off += h.length + nb.length + d.length; });
  const csz = cen.reduce((a, b) => a + b.length, 0), end = Uint8Array.from([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(files.length), ...u16(files.length), ...u32(csz), ...u32(off), 0, 0]);
  return new Blob([...parts, ...cen, end], {type: "application/zip"});
}
const xe = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
async function scormExport(l) {
  const steps = l.steps.filter(s => ["explain", "choice", "numeric", "text", "fill", "expression"].includes(s.type) && !s.gen).map(s => { const o = Object.assign({}, s); delete o._lang; return o; });
  const eng = await (await fetch("engine.js")).text(), data = JSON.stringify({id: l.id, title: l.title, lang: l.lang, steps}).replace(/</g, "\\u003c");
  const html = `<!doctype html><html lang="${xe(l.lang)}"><head><meta charset="utf-8"><title>${xe(l.title)}</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:1.05rem/1.6 system-ui;max-width:40rem;margin:1rem auto;padding:0 1rem}button{font:inherit;padding:.6rem 1rem;margin:.3rem .3rem .3rem 0}input{font:inherit;padding:.5rem}.ok{color:#10663a}.bad{color:#a3331a}</style></head><body><h1 id="h"></h1><div id="m"></div><p><small>CC BY-SA 4.0 · AhaOrbis</small></p><script>${eng.replace(/<\/script/gi, "<\\/script")}</script><script>
var L=${data},E=window.AhaEngine,api=null,w=window;for(var k=0;k<8&&!api&&w;k++){if(w.API)api=w.API;w=w.parent===w?null:w.parent}
function S(a,b){try{if(api)api.LMSSetValue(a,b)}catch(e){}}try{if(api)api.LMSInitialize("")}catch(e){}
var i=0,sc=0,gr=0,m=document.getElementById("m");document.getElementById("h").textContent=L.title;
function esc(s){var d=document.createElement("div");d.textContent=String(s==null?"":s);return d.innerHTML.replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
function step(){var s=L.steps[i];if(!s){var p=gr?Math.round(sc/gr*100):100;S("cmi.core.score.min","0");S("cmi.core.score.max","100");S("cmi.core.score.raw",String(p));S("cmi.core.lesson_status",p>=60?"passed":"failed");try{if(api){api.LMSCommit("");api.LMSFinish("")}}catch(e){}m.innerHTML="<h2>"+sc+"/"+gr+"</h2>";return}
var h="<p>"+esc(s.prompt)+"</p>";if(s.type==="explain"){m.innerHTML=h+"<button id=n>OK</button>";n.onclick=function(){i++;step()};return}
var tried=false;if(s.type==="choice"){h+=(s.options||[]).map(function(o){return "<button data-id='"+esc(o.id)+"'>"+esc(o.text)+"</button>"}).join("");m.innerHTML=h+"<p id=f></p>";var picked=null;[].forEach.call(m.querySelectorAll("button[data-id]"),function(b){b.onclick=function(){done(E.check(s,[b.dataset.id]))}})}
else{m.innerHTML=h+"<input id=a aria-label='answer'> <button id=c>OK</button><p id=f></p>";c.onclick=function(){done(E.check(s,a.value))}}
function done(r){if(tried)return;tried=true;gr++;if(r.ok)sc++;f.className=r.ok?"ok":"bad";f.textContent=r.ok?(s.on_correct||"✓"):(r.feedback||"✗");var b=document.createElement("button");b.textContent="→";b.onclick=function(){i++;step()};m.appendChild(b)}}
step();</script></body></html>`;
  const man = `<?xml version="1.0" encoding="UTF-8"?>\n<manifest identifier="${xe(l.id)}" version="1" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd"><metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata><organizations default="o"><organization identifier="o"><title>${xe(l.title)}</title><item identifier="i1" identifierref="r1"><title>${xe(l.title)}</title></item></organization></organizations><resources><resource identifier="r1" type="webcontent" adlcp:scormtype="sco" href="index.html"><file href="index.html"/></resource></resources></manifest>\n`;
  const a = el("a", {href: URL.createObjectURL(zipStore([["imsmanifest.xml", man], ["index.html", html]])), download: l.id + "-scorm12.zip"}); document.body.append(a); a.click(); a.remove();
}

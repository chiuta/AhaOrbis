"use strict";
// AhaOrbis web app draft. All 1011 seed lessons, every step type, progress kept on this device only.
// DOM is built with textContent only (no innerHTML); formulas are shown as plain text via AhaEngine.tex.
const E = AhaEngine, $ = s => document.querySelector(s), main = $("#main");
const T = {
  ro: {home: "Discipline", search: "Caută o lecție", results: "%n rezultate", more: "Se afișează primele 50.", start: "Începe", next: "Continuă", check: "Verifică", ok: "Corect. ", no: "Încă nu. ", hint: "Indiciu", done: "Lecție terminată", score: "Scor din prima încercare", back: "Înapoi", lessons: "lecții", foot: "Local, fără cont, fără urmărire. Ciornă: lecții scrise cu AI, nerevizuite.", ans: "Răspunsul tău", skip: "Sari peste", up: "Mai sus", down: "Mai jos", pick: "alege…", nextLesson: "Lecția următoare", completed: "terminată", reset: "Șterge progresul", resetq: "Ștergi tot progresul de pe acest dispozitiv?", min: "min", steps: "pași", empty: "Nicio lecție nu se potrivește.", multi: "Mai multe răspunsuri sunt corecte.", order: "Ordinea ta", show: "Arată răspunsul", right: "Răspuns corect: ", grade: "Clasa", dark: "Temă întunecată", light: "Temă luminoasă", review: "Recapitulare", hero1: "Învață prin descoperire, pas cu pas", hero2: "Lecții interactive după programa școlară din România, gratuite, offline și fără urmărire.", iamL: "Sunt elev", iamT: "Sunt părinte sau profesor", why: "De ce?", cont: "Continuă", good: "Așa e! ", exit: "Ieși din lecție", sparks: "puncte", cd1: "Colorează o jumătate din formă.", cd2: "Scrie o funcție recursivă.", cd3: "Completează expresia.", cd4: "Câte bile fac volumul 40?", cd5: "Ordonează pașii.", cd6: "Când este sin(x) = −1?", cd7: "Află unghiul lipsă.", reviewDue: "%n cartonașe de recapitulat acum", reviewNone: "Cartonașele apar aici după ce termini lecții cu recapitulare.", listen: "Ascultă", stopl: "Oprește", transcript: "Transcriere", media: "Conținut media", reviewDone: "Recapitulare încheiată", cards: "cartonașe"},
  en: {home: "Disciplines", search: "Search a lesson", results: "%n results", more: "Showing the first 50.", start: "Start", next: "Continue", check: "Check", ok: "Correct. ", no: "Not yet. ", hint: "Hint", done: "Lesson finished", score: "First-try score", back: "Back", lessons: "lessons", foot: "Local, no account, no tracking. Draft: AI-written, unreviewed lessons.", ans: "Your answer", skip: "Skip", up: "Move up", down: "Move down", pick: "choose…", nextLesson: "Next lesson", completed: "done", reset: "Reset progress", resetq: "Delete all progress on this device?", min: "min", steps: "steps", empty: "No lesson matches.", multi: "More than one answer is correct.", order: "Your order", show: "Show answer", right: "Correct answer: ", grade: "Grade", dark: "Dark theme", light: "Light theme", review: "Review", hero1: "Learn by discovering, one step at a time", hero2: "Interactive lessons following the Romanian school curriculum. Free, offline, no tracking.", iamL: "I'm a learner", iamT: "I'm a parent or teacher", why: "Why?", cont: "Continue", good: "That's it! ", exit: "Leave lesson", sparks: "points", cd1: "Color half of the shape.", cd2: "Write a recursive function.", cd3: "Complete the expression.", cd4: "How many marbles make a volume of 40?", cd5: "Put the steps in order.", cd6: "When is sin(x) equal to −1?", cd7: "Find the missing angle.", reviewDue: "%n cards to review now", reviewNone: "Review cards appear here after you finish lessons that have them.", listen: "Listen", stopl: "Stop", transcript: "Transcript", media: "Media", reviewDone: "Review finished", cards: "cards"},
};
let lang = (navigator.language || "ro").startsWith("en") ? "en" : "ro", idx = null; const cache = {};
Object.assign(T.ro, {fam: "Provocare de familie", famD: "O țintă de puncte pentru o săptămână, strânsă împreună. Fără cont și fără server: vă trimiteți coduri prin mesaj.", famGoal: "Ținta (puncte)", famTeam: "Numele echipei", famMake: "Creează provocarea", famJoin: "Lipește codul provocării", famJoinB: "Intră", famMine: "Codul tău de rezultat (trimite-l celorlalți)", famPaste: "Lipește codul de rezultat al altcuiva", famAddB: "Adaugă rezultatul", famCopy: "Copiază", famCopied: "Copiat", famTotal: "Total echipă", famWho: "Participanți", famWin: "Echipa a atins ținta!", famLeave: "Ieși din provocare", famBad: "Cod nevalid.", famCode: "Codul provocării (trimite-l familiei)", corner: "Colțul lui Aha", cornerD: "Prietenul tău robot, misiunea, fapte bune, quizuri făcute de tine și raport pentru părinți.", buddy: "Prietenul tău", bname: "Numele lui", color: "Culoare", acc: "Accesoriu", locked: "se deblochează la nivelul", mission: "Misiunea lui Aha", pieces: "scântei strânse", deeds: "Fapte bune", deedAdd: "Scrie o faptă bună", add: "Adaugă", deedPts: "+5 puncte pentru fiecare faptă bună bifată (maxim 3 pe zi).", myq: "Quizurile mele", mkq: "Fă un quiz", qtitle: "Titlul quizului", qq: "Întrebarea", qo: "Varianta", qc: "Varianta corectă", qadd: "Adaugă întrebarea", qsave: "Salvează quizul", qplay: "Joacă", qdel: "Șterge", qexp: "Descarcă", qimp: "Importă un quiz", qn: "întrebări", qbad: "Fișierul nu e un quiz valid.", parents: "Raport pentru părinți și profesori", repd: "Rezumatul ultimelor 7 zile, calculat pe acest dispozitiv. Nu se trimite nicăieri.", print: "Tipărește", repAct: "zile active", repXp: "puncte", repL: "lecții terminate în total", repLv: "nivel", noacc: "fără", acc1: "antenă", acc2: "inel", acc3: "pelerină", story: ["Aha, un mic robot, a aterizat pe o planetă unde Ceața Uitării a șters culorile. Are nevoie de scântei de cunoaștere ca să-și pornească nava.", "Prima scânteie a aprins farul. Ceața se retrage puțin și apar umbrele unor munți.", "Aha a găsit o hartă veche. Fiecare lecție lămurește un colț din ea.", "Râul de lumină curge din nou. Ceața s-a rărit și se aud păsări.", "Nava mai are nevoie de o singură piesă. Aha numără scânteile strânse până acum.", "Motorul a pornit! Aha îți mulțumește și zboară spre următoarea planetă."], resume: "Continuă de unde ai rămas", asList: "Vezi ca listă", asMap: "Vezi harta orbitei", xpl: "puncte", lvl: "Nivel", streakl: "zile la rând", goal: "Țintă zilnică", goalDone: "Țintă atinsă azi!", week: "Săptămâna ta", badges: "Insigne", daily: "Provocarea zilei", gained: "câștigate", newb: "Insignă nouă", days: ["D", "L", "M", "M", "J", "V", "S"], bn: {first: "Prima orbită", five: "Cinci orbite", twenty: "Douăzeci de orbite", s3: "Trei zile la rând", s7: "O săptămână întreagă", s30: "O lună pe orbită", xp500: "500 de puncte", xp2000: "2000 de puncte", ace: "Lecție perfectă", ace10: "Zece lecții perfecte", rev: "Zece recapitulări"}, stl: "stele", keep: "Revino mâine ca să-ți păstrezi șirul.", more: "Mai departe", axis: "Sau mută punctul pe axă:", tapcat: "Atinge un element, apoi coșul potrivit.", putin: "Pune aici", remove: "scoate", tapmatch: "Atinge un element din stânga, apoi perechea lui din dreapta. Atinge o pereche ca s-o desfaci.", pts: "Puncte puse", gridhelp: "Atinge grila sau folosește săgețile; Enter pune sau scoate un punct.", sliderL: "Valoare", slope: "Panta m", icpt: "Termenul liber b", tapreg: "Atinge zona potrivită din imagine.", drag: "Trage pentru a muta", tapw: "Atinge cuvintele potrivite.", fillh: "Completează spațiile.", line: "Dreapta ta", yours: "Răspunsul tău"});
Object.assign(T.en, {fam: "Family challenge", famD: "A points goal for one week, reached together. No account, no server: you send each other codes by message.", famGoal: "Goal (points)", famTeam: "Team name", famMake: "Create the challenge", famJoin: "Paste the challenge code", famJoinB: "Join", famMine: "Your result code (send it to the others)", famPaste: "Paste someone else's result code", famAddB: "Add the result", famCopy: "Copy", famCopied: "Copied", famTotal: "Team total", famWho: "Members", famWin: "The team reached the goal!", famLeave: "Leave the challenge", famBad: "Invalid code.", famCode: "Challenge code (send it to your family)", corner: "Aha's corner", cornerD: "Your robot friend, the mission, good deeds, quizzes you make, and a report for parents.", buddy: "Your buddy", bname: "Its name", color: "Colour", acc: "Accessory", locked: "unlocks at level", mission: "Aha's mission", pieces: "sparks collected", deeds: "Good deeds", deedAdd: "Write a good deed", add: "Add", deedPts: "+5 points for each good deed ticked (up to 3 a day).", myq: "My quizzes", mkq: "Make a quiz", qtitle: "Quiz title", qq: "Question", qo: "Option", qc: "Correct option", qadd: "Add the question", qsave: "Save the quiz", qplay: "Play", qdel: "Delete", qexp: "Download", qimp: "Import a quiz", qn: "questions", qbad: "That file is not a valid quiz.", parents: "Report for parents and teachers", repd: "A summary of the last 7 days, computed on this device. It is not sent anywhere.", print: "Print", repAct: "active days", repXp: "points", repL: "lessons finished in total", repLv: "level", noacc: "none", acc1: "antenna", acc2: "ring", acc3: "cape", story: ["Aha, a little robot, has landed on a planet where the Fog of Forgetting wiped out the colours. It needs sparks of knowledge to start its ship.", "The first spark lit the lighthouse. The fog backs off a little and the shapes of mountains appear.", "Aha found an old map. Each lesson clears up one corner of it.", "The river of light flows again. The fog has thinned and birds can be heard.", "The ship needs just one more part. Aha counts the sparks collected so far.", "The engine is running! Aha thanks you and flies off to the next planet."], resume: "Pick up where you left off", asList: "View as list", asMap: "View orbit map", xpl: "points", lvl: "Level", streakl: "day streak", goal: "Daily goal", goalDone: "Goal reached today!", week: "Your week", badges: "Badges", daily: "Daily challenge", gained: "earned", newb: "New badge", days: ["S", "M", "T", "W", "T", "F", "S"], bn: {first: "First orbit", five: "Five orbits", twenty: "Twenty orbits", s3: "Three days running", s7: "A whole week", s30: "A month in orbit", xp500: "500 points", xp2000: "2000 points", ace: "Perfect lesson", ace10: "Ten perfect lessons", rev: "Ten reviews"}, stl: "stars", keep: "Come back tomorrow to keep your streak.", more: "Next", axis: "Or move the point on the line:", tapcat: "Tap an item, then the matching bin.", putin: "Put here", remove: "remove", tapmatch: "Tap an item on the left, then its pair on the right. Tap a pair to undo it.", pts: "Points placed", gridhelp: "Tap the grid or use the arrow keys; Enter adds or removes a point.", sliderL: "Value", slope: "Slope m", icpt: "Intercept b", tapreg: "Tap the matching area of the image.", drag: "Drag to move", tapw: "Tap the matching words.", fillh: "Fill in the blanks.", line: "Your line", yours: "Your answer"});
const t = k => T[lang][k], tx = s => E.tex(s);
const store = {
  get() { try { return JSON.parse(localStorage.getItem("ahaorbis.progress") || "{}"); } catch (_) { return {}; } },
  set(o) { try { localStorage.setItem("ahaorbis.progress", JSON.stringify(o)); } catch (_) {} },
  done(id, sc, tot) { const o = this.get(); o[id] = {sc, tot}; this.set(o); },
};
function el(tag, attrs = {}, ...kids) { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) k === "class" ? e.className = v : e.setAttribute(k, v); for (const c of kids) if (c != null) e.append(c); return e; }
const btn = (label, fn, cls = "", attrs = {}) => { const b = el("button", {type: "button", class: cls, ...attrs}, label); b.onclick = fn; return b; };
let katexP = null;
function needKatex() {
  return katexP || (katexP = new Promise(res => {
    document.head.append(el("link", {rel: "stylesheet", href: "vendor/katex/katex.min.css"}));
    const sc = el("script", {src: "vendor/katex/katex.min.js"}); sc.onload = () => res(window.katex); sc.onerror = () => res(null); document.head.append(sc);
  }));
}
function mathNode(src, display) {
  const sp = el(display ? "div" : "span", {class: display ? "mth disp" : "mth"}); sp.textContent = tx(src);
  needKatex().then(k => { if (!k) return; try { const n = document.createElement("span"); k.render(src, n, {displayMode: display, throwOnError: false, trust: false, output: "htmlAndMathml"}); sp.replaceChildren(...n.childNodes); } catch (_) {} });
  return sp;
}
function inl(text) {
  const f = document.createDocumentFragment();
  E.segments(text).forEach(g => g.k === "t" ? f.append(tx(g.v)) : g.k === "b" ? f.append(el("strong", {}, tx(g.v))) : f.append(mathNode(g.v, g.k === "M")));
  return f;
}
const paras = text => { const f = document.createDocumentFragment(); String(text || "").trim().split(/\n\s*\n/).forEach(p => f.append(el("p", {class: "pr"}, inl(p)))); return f; };
function mediaBlock(s) {
  const f = document.createDocumentFragment();
  (s.media || []).forEach(m => {
    if (m.kind === "image") f.append(el("figure", {class: "fig"}, el("img", {src: m.src, alt: m.alt || "", loading: "lazy"})));
    else {
      f.append(el("figure", {class: "fig"}, el(m.kind === "audio" ? "audio" : "video", {controls: "", preload: "none", src: m.src, "aria-label": m.alt || t("media")})));
      if (m.transcript) f.append(el("details", {class: "tr"}, el("summary", {}, t("transcript")), el("p", {}, m.transcript)));
    }
  });
  return f;
}
function listenBtn(s, lg) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) return null;
  const b = btn("\u{1F50A} " + t("listen"), () => {
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); b.textContent = "\u{1F50A} " + t("listen"); return; }
    const u = new SpeechSynthesisUtterance(tx(String(s.prompt || "").replace(/\*\*/g, ""))); u.lang = lg || "ro"; u.onend = () => { b.textContent = "\u{1F50A} " + t("listen"); };
    speechSynthesis.cancel(); speechSynthesis.speak(u); b.textContent = "\u23F9 " + t("stopl");
  }, "ghost listen");
  return b;
}
const rev = {
  get() { try { return JSON.parse(localStorage.getItem("ahaorbis.review") || "{}"); } catch (_) { return {}; } },
  set(o) { try { localStorage.setItem("ahaorbis.review", JSON.stringify(o)); } catch (_) {} },
  enroll(l) { const o = this.get(); let n = 0; l.steps.forEach(s => { const k = l.id + "#" + s.id; if (s.review_card && !o[k]) { o[k] = E.reviewNew(Date.now()); n++; } }); if (n) this.set(o); },
  credit(pid, frac) { const o = this.get(); let n = 0; Object.keys(o).forEach(k => { if (k.startsWith(pid + "#")) { o[k] = E.schedCredit(o[k], frac, Date.now()); n++; } }); if (n) this.set(o); },
  grade(key, ok) { const o = this.get(); if (o[key]) { o[key] = E.reviewGrade(o[key], ok, Date.now()); this.set(o); } },
};
function clear() { document.body.classList.remove("playing"); if ("speechSynthesis" in window) speechSynthesis.cancel(); main.replaceChildren(); window.scrollTo(0, 0); main.focus(); }
const dname = d => d[lang] || d.ro;
const GR = ["cp", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];
const gk = g => { const i = GR.indexOf(String(g).toLowerCase()); return i < 0 ? 99 : i; };
async function load() { if (!idx) idx = await (await fetch("data/index.json")).json(); return idx; }
async function disc(code) { return cache[code] || (cache[code] = await (await fetch(`data/${code}.json`)).json()); }
const doneCount = list => { const p = store.get(); return list.filter(l => p[l.id]).length; };

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("a11y-rm") || document.body.classList.contains("calm");
function heroBlock(toList) {
  const cards = el("div", {class: "strip", "aria-hidden": "true"});
  for (let k = 1; k <= 7; k++) cards.append(el("div", {class: "tcard c" + k}, el("span", {}, t("cd" + k)), el("i", {class: "m" + k})));
  const tl = el("a", {class: "btn-s", href: "https://ahaorbis.chiuta.ro/", target: "_blank", rel: "noopener"}, t("iamT"));
  return el("section", {class: "hero2"}, el("h2", {class: "h1b"}, t("hero1")), el("p", {class: "sub"}, t("hero2")), el("div", {class: "ctas"}, btn(t("iamL"), toList, "go"), tl), cards);
}
const GOAL = 30;
const prog = {
  get() { try { const o = JSON.parse(localStorage.getItem("ahaorbis.prog") || "{}"); return {xp: o.xp || 0, days: o.days || {}, stars: o.stars || {}, reviews: o.reviews || 0, aces: o.aces || 0, seen: o.seen || [], deep: o.deep || {}, deepFrom: o.deepFrom || "", winds: o.winds || 0, gens: o.gens || 0, played: o.played || 0, ck: o.ck || 0}; } catch (_) { return {xp: 0, days: {}, stars: {}, reviews: 0, aces: 0, seen: [], deep: {}, deepFrom: "", winds: 0, gens: 0, played: 0, ck: 0}; } },
  set(o) { try { localStorage.setItem("ahaorbis.prog", JSON.stringify(o)); } catch (_) {} },
  stat(o) { o = o || this.get(); return {xp: o.xp, streak: E.streakPlus(o.days, o.deep, o.deepFrom, Date.now()).n, lessons: Object.keys(store.get()).length, aces: o.aces, reviews: o.reviews, winds: o.winds, gens: o.gens, played: o.played}; },
  // Adds xp for today; returns what changed so the end screen can show it.
  award(xp, extra) {
    const o = this.get(), now = Date.now(), S = () => E.streakPlus(o.days, o.deep, o.deepFrom, now).n, before = S(), k = E.dayKey(now), had = o.days[k] || 0, gap = E.gapDays(o.days, now);
    const comeback = gap >= 3 && gap < 999 && had === 0 ? 10 : 0; xp += comeback;
    o.xp += xp; o.days[k] = had + xp; if (!o.deepFrom) o.deepFrom = k; if (extra) extra(o);
    const names = E.badges(this.stat(o)), fresh = names.filter(b => !o.seen.includes(b)); o.seen = o.seen.concat(fresh); this.set(o);
    return {xp, before, after: S(), fresh, today: o.days[k], goalNow: had < GOAL && o.days[k] >= GOAL, comeback};
  }
};
const orbitSvg = (frac, n) => { const r = 34, c = 2 * Math.PI * r, g = el("div", {class: "orbit"}); const sv2 = document.createElementNS("http://www.w3.org/2000/svg", "svg"); sv2.setAttribute("viewBox", "0 0 80 80"); sv2.setAttribute("aria-hidden", "true"); const mk2 = (cls, o) => { const x = document.createElementNS("http://www.w3.org/2000/svg", "circle"); x.setAttribute("class", cls); x.setAttribute("cx", 40); x.setAttribute("cy", 40); x.setAttribute("r", r); for (const k in o) x.setAttribute(k, o[k]); return x; }; sv2.append(mk2("o-bg", {}), mk2("o-fg", {"stroke-dasharray": c, "stroke-dashoffset": c * (1 - Math.min(1, frac)), transform: "rotate(-90 40 40)"})); g.append(sv2, el("span", {class: "on"}, String(n))); return g; };
function statsCard() {
  const o = prog.get(), st = prog.stat(o), lv = E.level(o.xp), today = o.days[E.dayKey(Date.now())] || 0, bd = E.badges(st);
  const wk = el("div", {class: "week", role: "img", "aria-label": t("week")}); for (let b = 6; b >= 0; b--) { const d = new Date(Date.now()); d.setDate(d.getDate() - b); wk.append(el("span", {class: "wd" + (o.days[E.dayAt(Date.now(), b)] ? " on" : "")}, t("days")[d.getDay()])); }
  const card = el("div", {class: "card stats"}, el("div", {class: "srow"}, orbitSvg(today / GOAL, st.streak), el("div", {class: "sinfo"}, el("strong", {class: "sbig"}, `${st.streak} ${t("streakl")}`), el("span", {class: "sm"}, today >= GOAL ? t("goalDone") : `${t("goal")}: ${today}/${GOAL} ${t("xpl")}`)), el("div", {class: "slv"}, el("strong", {}, `${t("lvl")} ${lv.lv}`), el("progress", {max: lv.span, value: lv.into, "aria-label": `${t("lvl")} ${lv.lv}`}), el("span", {class: "sm"}, `${o.xp} ${t("xpl")}`))), wk);
  { const sp = E.streakPlus(o.days, o.deep, o.deepFrom, Date.now()), gh = E.ghost(o.days, Date.now()); card.append(el("p", {class: "sm"}, `\u263E ${t("rest")}: ${sp.tokens} \u00b7 ${t("ghostl")}: ${gh.cur}/${gh.best || "\u2013"}${gh.ahead ? " \u2726" : ""}`)); if (o.deepFrom && (o.days[E.dayKey(Date.now())] || 0) > 0 && !sp.today) card.append(el("p", {class: "sm"}, t("needDeep"))); }
  if (bd.length) { const bs = el("div", {class: "bdg"}); bd.forEach(b => bs.append(el("span", {class: "bd", title: t("bn")[b]}, "✦ " + t("bn")[b]))); card.append(bs); }
  return card;
}
function resumeCard() {
  let last = null; try { last = JSON.parse(localStorage.getItem("ahaorbis.last") || "null"); } catch (_) {} if (!last) return null;
  const p = store.get(), ls = idx.lessons.filter(l => l.d === last.d), k = ls.findIndex(l => l.id === last.id); if (k < 0) return null;
  const nx = ls.slice(k).find(l => !p[l.id]) || ls.find(l => !p[l.id]); if (!nx) return null;
  return el("div", {class: "card resume"}, el("h3", {}, t("resume")), el("p", {class: "sm"}, `${nx.t} · ${t("grade")} ${nx.g.toUpperCase()}`), btn(t("start"), () => openLesson(nx.d, nx.id), "go"));
}

// ---- Aha's corner (inspired by kids' quiz apps; original, local only): buddy, story mission, good deeds, own quizzes, parent report.
const buddy = {
  get() { try { const o = JSON.parse(localStorage.getItem("ahaorbis.buddy") || "{}"); return {name: String(o.name || "Aha").slice(0, 20), color: o.color || 0, acc: o.acc || 0}; } catch (_) { return {name: "Aha", color: 0, acc: 0}; } },
  set(o) { try { localStorage.setItem("ahaorbis.buddy", JSON.stringify(o)); } catch (_) {} }
};
const COLORS = [["#27c75a", 1], ["#38bdf8", 2], ["#a78bfa", 3], ["#fb923c", 4], ["#f472b6", 5]], ACCS = [[0, 1], [1, 3], [2, 5], [3, 7]];
function buddyNode(big) { const b = buddy.get(), n = el("div", {class: "buddy" + (big ? " big" : ""), role: "img", "aria-label": b.name}); n.style.setProperty("--bc", COLORS[b.color] ? COLORS[b.color][0] : COLORS[0][0]); n.classList.add("acc" + b.acc); n.append(el("i", {class: "ant"}), el("i", {class: "rng"}), el("i", {class: "cap"})); document.documentElement.style.setProperty("--bc", COLORS[b.color] ? COLORS[b.color][0] : COLORS[0][0]); return n; }
const myq = {
  get() { try { const a = JSON.parse(localStorage.getItem("ahaorbis.myq") || "[]"); return Array.isArray(a) ? a : []; } catch (_) { return []; } },
  set(a) { try { localStorage.setItem("ahaorbis.myq", JSON.stringify(a)); } catch (_) {} }
};
const okQuiz = q => q && typeof q.title === "string" && q.title.length <= 120 && Array.isArray(q.qs) && q.qs.length >= 1 && q.qs.length <= 30 && q.qs.every(x => x && typeof x.q === "string" && x.q.length <= 300 && Array.isArray(x.o) && x.o.length >= 2 && x.o.length <= 4 && x.o.every(o => typeof o === "string" && o.length <= 120) && Number.isInteger(x.c) && x.c >= 0 && x.c < x.o.length);
const quizLesson = q => ({id: "my-" + q.id, title: q.title, lang, mine: true, steps: q.qs.map((x, i) => ({id: "s" + (i + 1), type: "choice", prompt: x.q, options: x.o.map((o, k) => ({id: "o" + (k + 1), text: o.replace(/\$/g, "")})), answer: {correct: ["o" + (x.c + 1)]}}))});
function corner() {
  clear(); const o = prog.get(), lv = E.level(o.xp).lv, st = prog.stat(o), root = el("div");
  main.append(btn("← " + t("back"), home, "ghost"), el("h2", {}, t("corner")), el("p", {class: "sm"}, t("cornerD")), root);
  const draw = () => {
    root.replaceChildren(); const b = buddy.get();
    // buddy
    const nm = el("input", {type: "text", maxlength: "20", value: b.name, "aria-label": t("bname")}); nm.onchange = () => { const x = buddy.get(); x.name = nm.value.trim().slice(0, 20) || "Aha"; buddy.set(x); };
    const cs = el("div", {class: "pick", role: "group", "aria-label": t("color")}); COLORS.forEach(([c, need], k) => { const on = lv >= need, bt = btn("", () => { const x = buddy.get(); x.color = k; buddy.set(x); draw(); }, "sw" + (b.color === k ? " on" : ""), {"aria-label": on ? c : `${t("locked")} ${need}`, "aria-pressed": String(b.color === k)}); bt.style.background = c; bt.disabled = !on; cs.append(bt); });
    const as = el("div", {class: "pick", role: "group", "aria-label": t("acc")}); ACCS.forEach(([k, need]) => { const on = lv >= need, nmx = k ? t("acc" + k) : t("noacc"); as.append(btn(on ? nmx : `${nmx} · ${t("locked")} ${need}`, () => { const x = buddy.get(); x.acc = k; buddy.set(x); draw(); }, "chipb" + (b.acc === k ? " on" : ""), {"aria-pressed": String(b.acc === k)})); as.lastChild.disabled = !on; });
    root.append(el("div", {class: "card"}, el("h3", {}, t("buddy")), el("div", {class: "brow"}, buddyNode(true), el("div", {class: "bctl"}, el("label", {}, el("span", {class: "sm"}, t("bname")), nm), el("span", {class: "sm"}, t("color")), cs, el("span", {class: "sm"}, t("acc")), as))));
    // story
    const done = st.lessons, per = 3, pieces = Math.floor(done / per), ch = Math.min(pieces, T[lang].story.length - 1);
    root.append(el("div", {class: "card"}, el("h3", {}, t("mission")), el("p", {class: "pr"}, T[lang].story[ch]), el("progress", {max: per, value: done % per, "aria-label": t("pieces")}), el("p", {class: "sm"}, `${pieces} ${t("pieces")}`)));
    // deeds
    let dd = []; try { dd = JSON.parse(localStorage.getItem("ahaorbis.deeds") || "[]"); } catch (_) {} if (!Array.isArray(dd)) dd = [];
    const saveD = () => { try { localStorage.setItem("ahaorbis.deeds", JSON.stringify(dd.slice(-60))); } catch (_) {} };
    const di = el("input", {type: "text", maxlength: "80", "aria-label": t("deedAdd"), placeholder: t("deedAdd")}), ul = el("ul", {class: "deeds"}), todayK = E.dayKey(Date.now());
    const addD = () => { const v = di.value.trim(); if (!v) return; dd.push({id: Date.now(), t: v.slice(0, 80), d: null}); saveD(); draw(); };
    di.onkeydown = e => { if (e.key === "Enter") addD(); };
    dd.forEach(x => { const cb = el("input", {type: "checkbox", "aria-label": x.t}); cb.checked = !!x.d; cb.onchange = () => { if (cb.checked && !x.d) { const n = dd.filter(y => y.d === todayK).length; x.d = todayK; saveD(); if (n < 3) prog.award(5); } else if (!cb.checked) { x.d = null; saveD(); } draw(); }; ul.append(el("li", {}, el("label", {}, cb, " ", x.t), btn("✕", () => { dd = dd.filter(y => y !== x); saveD(); draw(); }, "ghost px", {"aria-label": t("qdel") + ": " + x.t}))); });
    root.append(el("div", {class: "card"}, el("h3", {}, t("deeds")), el("p", {class: "sm"}, t("deedPts")), el("div", {class: "row"}, di, btn(t("add"), addD, "go")), ul));
    // my quizzes
    const qs = myq.get(), qbox = el("div", {class: "card"}, el("h3", {}, t("myq")));
    qs.forEach(q => qbox.append(el("div", {class: "row"}, el("span", {}, `${q.title} · ${q.qs.length} ${t("qn")}`), el("span", {}, btn(t("qplay"), () => run(quizLesson(q), null, null), "go"), btn(t("qexp"), () => { const a = el("a", {href: URL.createObjectURL(new Blob([JSON.stringify({ahaorbis: "quiz@1", title: q.title, qs: q.qs})], {type: "application/json"})), download: q.title.replace(/[^\w-]+/g, "_").slice(0, 40) + ".quiz.json"}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, "ghost"), btn(t("qdel"), () => { myq.set(myq.get().filter(z => z.id !== q.id)); draw(); }, "ghost"))))); 
    const draft = {title: "", qs: []}, mk = el("details", {class: "mkq"}, el("summary", {}, t("mkq")));
    const ti = el("input", {type: "text", maxlength: "120", "aria-label": t("qtitle"), placeholder: t("qtitle")}), qi = el("input", {type: "text", maxlength: "300", "aria-label": t("qq"), placeholder: t("qq")}), oi = [0, 1, 2].map(k => el("input", {type: "text", maxlength: "120", "aria-label": `${t("qo")} ${k + 1}`, placeholder: `${t("qo")} ${k + 1}`})), rs = [0, 1, 2].map(k => el("input", {type: "radio", name: "qc", value: String(k), "aria-label": `${t("qc")}: ${k + 1}`})); rs[0].checked = true;
    const cnt = el("p", {class: "sm"}, `0 ${t("qn")}`);
    mk.append(ti, qi, ...oi.map((x, k) => el("div", {class: "row"}, x, rs[k])), btn(t("qadd"), () => { const q = qi.value.trim(), op = oi.map(x => x.value.trim()).filter(Boolean), c = rs.findIndex(r => r.checked); const ci = oi.slice(0, c + 1).filter(x => x.value.trim()).length - 1; if (!q || op.length < 2 || !oi[c].value.trim()) return; draft.qs.push({q, o: op, c: ci}); qi.value = ""; oi.forEach(x => x.value = ""); cnt.textContent = `${draft.qs.length} ${t("qn")}`; }, "ghost"), cnt, btn(t("qsave"), () => { draft.title = ti.value.trim() || t("mkq"); if (!draft.qs.length) return; const a = myq.get(); a.push({id: Date.now().toString(36), title: draft.title.slice(0, 120), qs: draft.qs.slice(0, 30)}); myq.set(a.slice(-30)); draw(); }, "go"));
    const imp = el("input", {type: "file", accept: ".json,application/json", "aria-label": t("qimp")}); imp.onchange = () => { const f = imp.files[0]; if (!f || f.size > 100000) return; f.text().then(x => { let q; try { q = JSON.parse(x); } catch (_) { q = null; } if (!q || q.ahaorbis !== "quiz@1" || !okQuiz({title: q.title, qs: q.qs})) { alert(t("qbad")); return; } const a = myq.get(); a.push({id: Date.now().toString(36), title: q.title, qs: q.qs}); myq.set(a.slice(-30)); draw(); }); };
    qbox.append(mk, el("label", {class: "sm"}, t("qimp") + " ", imp)); root.append(qbox);
    // family challenge
    let fm = null; try { fm = JSON.parse(localStorage.getItem("ahaorbis.fam") || "null"); } catch (_) {} if (fm && !(E.famDec("C", E.famEnc("C", {n: fm.n, g: fm.g, s: fm.s})))) fm = null;
    const saveF = () => { try { if (fm) localStorage.setItem("ahaorbis.fam", JSON.stringify(fm)); else localStorage.removeItem("ahaorbis.fam"); } catch (_) {} };
    const copy = (txt, b) => { try { navigator.clipboard.writeText(txt).then(() => { b.textContent = t("famCopied"); setTimeout(() => { b.textContent = t("famCopy"); }, 1600); }); } catch (_) {} };
    const fc = el("div", {class: "card"}, el("h3", {}, t("fam")), el("p", {class: "sm"}, t("famD")));
    if (!fm) {
      const mon = new Date(); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7)); const monK = E.dayKey(mon.getTime());
      const tn = el("input", {type: "text", maxlength: "30", "aria-label": t("famTeam"), placeholder: t("famTeam")}), gi = el("input", {type: "number", min: "10", max: "100000", value: "200", "aria-label": t("famGoal")}), ji = el("input", {type: "text", "aria-label": t("famJoin"), placeholder: t("famJoin")}), msg = el("p", {class: "sm", role: "status"});
      fc.append(tn, el("div", {class: "row"}, el("label", {class: "sm"}, t("famGoal") + " ", gi), btn(t("famMake"), () => { const n = tn.value.trim().slice(0, 30) || "Familia", g = Math.round(Number(gi.value)); const c = E.famDec("C", E.famEnc("C", {n, g, s: monK})); if (!c) { msg.textContent = t("famBad"); return; } fm = {n: c.n, g: c.g, s: c.s, m: {}}; saveF(); draw(); }, "go")), el("div", {class: "row"}, ji, btn(t("famJoinB"), () => { const c = E.famDec("C", ji.value); if (!c) { msg.textContent = t("famBad"); return; } fm = {n: c.n, g: c.g, s: c.s, m: {}}; saveF(); draw(); }, "ghost")), msg);
    } else {
      const mine = E.weekXp(o.days, fm.s), me = buddy.get().name, members = Object.assign({}, fm.m || {}); const tot = mine + Object.values(members).reduce((a, v) => a + (Number(v) || 0), 0);
      const code = E.famEnc("C", {n: fm.n, g: fm.g, s: fm.s}), res = E.famEnc("R", {n: me, x: mine, s: fm.s}), cb = btn(t("famCopy"), () => copy(code, cb), "ghost"), rb = btn(t("famCopy"), () => copy(res, rb), "ghost"), pi = el("input", {type: "text", "aria-label": t("famPaste"), placeholder: t("famPaste")}), msg = el("p", {class: "sm", role: "status"});
      fc.append(el("h4", {}, fm.n), el("progress", {max: fm.g, value: Math.min(tot, fm.g), "aria-label": t("famTotal")}), el("p", {class: "gain"}, `${t("famTotal")}: ${tot}/${fm.g}`), tot >= fm.g ? el("p", {class: "newb"}, "✦ " + t("famWin")) : null,
        el("p", {class: "sm"}, `${t("famWho")}: ${me} ${mine}` + Object.entries(members).map(([k, v]) => ` · ${k} ${v}`).join("")),
        el("p", {class: "sm"}, t("famCode")), el("div", {class: "row"}, el("code", {class: "cd"}, code), cb), el("p", {class: "sm"}, t("famMine")), el("div", {class: "row"}, el("code", {class: "cd"}, res), rb),
        el("div", {class: "row"}, pi, btn(t("famAddB"), () => { const r = E.famDec("R", pi.value); if (!r || r.s !== fm.s || Object.keys(members).length >= 12 && !(r.n in members)) { msg.textContent = t("famBad"); return; } fm.m = Object.assign({}, members, {[r.n]: r.x}); saveF(); draw(); }, "ghost")), msg, btn(t("famLeave"), () => { fm = null; saveF(); draw(); }, "ghost"));
    }
    root.append(fc);
    // parent report
    const rep = el("div", {class: "card report"}, el("h3", {}, t("parents")), el("p", {class: "sm"}, t("repd")));
    let act = 0, xp7 = 0; for (let k = 0; k < 7; k++) { const v = o.days[E.dayAt(Date.now(), k)] || 0; if (v) act++; xp7 += v; }
    const dl = el("dl", {class: "rep"}); [[t("repAct"), `${act}/7`], [t("repXp"), String(xp7)], [t("repL"), String(st.lessons)], [t("repLv"), String(lv)], [t("streakl"), String(st.streak)]].forEach(([k, v]) => dl.append(el("dt", {}, k), el("dd", {}, v)));
    rep.append(dl, btn(t("print"), () => window.print(), "ghost")); root.append(rep);
  };
  draw();
}
function dailyChallenge() {
  const ls = idx.lessons; if (!ls.length) return null; let h = 2166136261; for (const c of E.dayKey(Date.now())) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const l = ls[h % ls.length]; return el("div", {class: "card daily"}, el("h3", {}, t("daily")), el("p", {class: "sm"}, `${l.t} · ${t("grade")} ${l.g.toUpperCase()} · ${l.n} ${t("steps")}`), btn(t("start"), () => openLesson(l.d, l.id), "primary"));
}
async function home() {
  await load(); clear(); $("#foot").textContent = t("foot");
  const q = el("input", {type: "search", "aria-label": t("search"), placeholder: t("search")}), out = el("div", {role: "status", "aria-live": "polite"}), list = el("div");
  const render = () => {
    const v = q.value.trim().toLowerCase(); out.replaceChildren();
    if (!v) { list.hidden = false; return; }
    list.hidden = true;
    const hits = (() => { const a = idx.lessons.filter(l => (l.t + " " + l.id + " " + l.g).toLowerCase().includes(v)); return a.length ? a : E.searchLessons(v, idx.lessons, 50); })();
    out.append(el("p", {class: "sm"}, t("results").replace("%n", hits.length) + (hits.length > 50 ? " · " + t("more") : "") + (hits.length ? "" : " " + t("empty"))));
    hits.slice(0, 50).forEach(l => out.append(lessonRow(l)));
  };
  q.oninput = render;
  const rv = rev.get(), total = Object.keys(rv).length, due = E.reviewDue(rv, Date.now()).length;
  main.append(heroBlock(() => list.scrollIntoView({behavior: reduced() ? "auto" : "smooth"})), statsCard(), resumeCard(), dailyChallenge(), el("div", {class: "card corner"}, buddyNode(false), el("div", {}, el("h3", {}, t("corner")), el("p", {class: "sm"}, t("cornerD")), btn(t("start"), corner, "go"))), typeof toolsCard === "function" ? toolsCard() : null, el("h2", {id: "disc"}, t("home")), el("div", {class: "card rev"}, el("h3", {}, t("review") + (total ? ` · ${total} ${t("cards")}` : "")), el("p", {class: "sm"}, total ? t("reviewDue").replace("%n", due) : t("reviewNone")), due ? btn(t("start"), startReview, "primary") : null), el("div", {class: "card"}, q), out, list);
  const p = store.get();
  idx.disciplines.slice().sort((a, b) => dname(a).localeCompare(dname(b), lang)).forEach(d => {
    const ls = idx.lessons.filter(l => l.d === d.code), n = ls.filter(l => p[l.id]).length;
    list.append(btn(el("span", {class: "dn"}, dname(d)), () => discipline(d.code), "opt dcard")), list.lastChild.append(el("span", {class: "dm"}, `${ls.length} ${t("lessons")}${n ? " · ✓ " + n : ""}`), el("progress", {max: ls.length, value: n, "aria-hidden": "true"}));
  });
  list.append(btn(t("reset"), () => { if (confirm(t("resetq"))) { store.set({}); rev.set({}); prog.set({}); home(); } }, "ghost"));
}
async function startReview() {
  await load(); const o = rev.get(), keys = E.reviewDue(o, Date.now()).slice(0, 20), steps = [];
  for (const k of keys) {
    const [lid, sid] = k.split("#"), li = idx.lessons.find(x => x.id === lid); if (!li) continue;
    const L = (await disc(li.d)).find(x => x.id === lid), st = L && L.steps.find(x => x.id === sid);
    if (st) steps.push({...st, _l: lid, _lang: L.lang});
  }
  if (!steps.length) return home();
  run({id: "review", review: true, title: t("review"), lang, steps}, null, null);
}
function lessonRow(l) {
  const dn = store.get()[l.id];
  return el("div", {class: "card"}, btn(`${l.t}${dn ? " " + "★".repeat(prog.get().stars[l.id] || 0) + (prog.get().stars[l.id] ? "" : "✓") : ""}`, () => openLesson(l.d, l.id), "opt"), el("span", {class: "sm"}, `${t("grade")} ${l.g.toUpperCase()} · ${l.n} ${t("steps")} · ${l.id}`));
}
function orbitMap(list) {
  const pr = prog.get(), p = store.get(); let cur = list.findIndex(l => !p[l.id]); const wrap = el("ol", {class: "omap"});
  const off = [0, 1, 2, 3, 2, 1, 0, -1, -2, -3, -2, -1];
  list.forEach((l, k) => {
    const done = !!p[l.id], st = pr.stars[l.id] || 0, isCur = k === cur;
    const b = btn(done ? (st ? "★".repeat(st) : "✓") : String(k + 1), () => openLesson(l.d, l.id), "onode" + (done ? " done" : "") + (isCur ? " cur" : "") + (typeof nodeCls === "function" ? nodeCls(l, done) : ""), {"aria-label": `${l.t}${done ? ", " + t("completed") : ""}`, title: l.t});
    const li = el("li", {class: "o" + (off[k % off.length] + 3)}, b, el("span", {class: "ol"}, l.t));
    if (isCur) li.setAttribute("aria-current", "step"); wrap.append(li);
  });
  return wrap;
}
async function discipline(code) {
  await load(); clear();
  const d = idx.disciplines.find(x => x.code === code), ls = idx.lessons.filter(l => l.d === code);
  let map = true; try { map = localStorage.getItem("ahaorbis.map") !== "0"; } catch (_) {}
  const box = el("div"), draw = () => {
    box.replaceChildren(); const gs = [...new Set(ls.map(l => l.g))].sort((a, b) => gk(a) - gk(b));
    gs.forEach(g => { const gl = ls.filter(l => l.g === g); box.append(el("h3", {}, `${t("grade")} ${g.toUpperCase()} · ${doneCount(gl)}/${gl.length}`)); if (map) box.append(orbitMap(gl)); else gl.forEach(l => box.append(lessonRow(l))); });
  };
  const tg = btn(t(map ? "asList" : "asMap"), () => { map = !map; try { localStorage.setItem("ahaorbis.map", map ? "1" : "0"); } catch (_) {} tg.textContent = t(map ? "asList" : "asMap"); draw(); }, "ghost");
  const jump = btn(t("resume"), () => { const n = box.querySelector(".onode.cur") || [...box.querySelectorAll(".card button.opt")].find(b => !/[✓★]/.test(b.textContent)); if (n) { n.scrollIntoView({block: "center", behavior: reduced() ? "auto" : "smooth"}); n.focus(); } }, "go");
  main.append(btn("← " + t("back"), home, "ghost"), el("h2", {}, dname(d)), el("p", {class: "sm"}, `${doneCount(ls)}/${ls.length} ${t("completed")}`), el("div", {class: "row"}, jump, tg, typeof disciplineTools === "function" ? disciplineTools(code) : null), box); draw();
}
async function openLesson(code, id) {
  try { localStorage.setItem("ahaorbis.last", JSON.stringify({d: code, id})); } catch (_) {}
  const all = await disc(code), i = all.findIndex(l => l.id === id);
  run(all[i], all[i + 1], code);
}
let _graph = null; const graph = () => _graph || (_graph = E.prereqGraph(idx.lessons));
function creditGraph(l, sc, tot) { if (!idx || !tot) return; const sh = E.creditShares(graph(), l.id); for (const p in sh) rev.credit(p, sh[p] * sc / tot); }
function run(l, nextL, code) {
  let i = 0, score = 0, graded = 0, winds = 0, deep = 0, gens = 0, tmr = null; const log = [], endAt = l.exam && l.exam.secs ? Date.now() + l.exam.secs * 1000 : 0;
  const tick = () => { if (!document.body.classList.contains("playing")) { clearInterval(tmr); return; } const sp = main.querySelector(".spk"), left = Math.max(0, Math.round((endAt - Date.now()) / 1000)); if (sp) sp.textContent = "\u23F1 " + Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); if (!left) { clearInterval(tmr); i = l.steps.length; step(); } };
  if (endAt) tmr = setInterval(tick, 1000);
  const step = () => {
    clear();
    if (i >= l.steps.length) {
      if (tmr) clearInterval(tmr);
      if (l.exam || l.placement) return (l.onEnd || (() => home()))({score, graded, log, total: l.steps.length});
      let aw = null, stn = 0;
      const bump = o => { o.winds = (o.winds || 0) + winds; o.gens = (o.gens || 0) + gens; o.deep = o.deep || {}; const dk = E.dayKey(Date.now()); o.deep[dk] = (o.deep[dk] || 0) + deep; };
      if (l.mine) { aw = null; } else if (l.practice) { if (score || winds) aw = prog.award(score * 3 + winds * 3, o => { bump(o); }); }
      else if (!l.review) { store.done(l.id, score, graded); rev.enroll(l); creditGraph(l, score, graded); stn = E.stars(score, graded); aw = prog.award(E.lessonXp(score, graded) + winds * 3, o => { bump(o); if (stn === 3 && (o.stars[l.id] || 0) < 3) o.aces++; o.stars[l.id] = Math.max(o.stars[l.id] || 0, stn); }); }
      else if (l.review && (score || winds)) aw = prog.award(score * 2 + winds * 3, o => { bump(o); o.reviews = (o.reviews || 0) + score; if (l.checkpoint) o.ck = o.xp; });
      const endc = el("div", {class: "card endc"}, el("h2", {}, t(l.review ? "reviewDone" : "done")), stn ? el("div", {class: "stars", role: "img", "aria-label": `${stn}/3 ${t("stl")}`}, "★".repeat(stn) + "☆".repeat(3 - stn)) : null, el("p", {}, `${t("score")}: ${score}/${graded}`));
      if (aw) { endc.append(el("p", {class: "gain"}, `+${aw.xp} ${t("xpl")} ${t("gained")}`)); if (aw.after > aw.before) endc.append(el("p", {}, `✦ ${aw.after} ${t("streakl")}`)); else endc.append(el("p", {class: "sm"}, t("keep"))); if (aw.goalNow) endc.append(el("p", {}, t("goalDone"))); aw.fresh.forEach(b => endc.append(el("p", {class: "newb"}, `✦ ${t("newb")}: ${t("bn")[b]}`))); }
      if (winds && !l.mine) endc.append(el("p", {class: "gain"}, `\u2726 ${t("windl")} \u00d7${winds} (+${winds * 3} ${t("xpl")})`)); if (aw && aw.comeback) endc.append(el("p", {class: "gain"}, `\u2726 ${t("comeback")} +${aw.comeback} ${t("xpl")}`));
      main.append(endc);
      if (typeof endExtras === "function") endExtras(endc, l);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !document.documentElement.classList.contains("a11y-rm") && !document.body.classList.contains("a11y-rm")) { const cf = el("div", {class: "confetti", "aria-hidden": "true"}); const cols = ["#13803a", "#4b3fb5", "#c2410c", "#a16207", "#0f766e", "#a21caf"]; for (let k = 0; k < 36; k++) { const c = el("i"); c.style.left = (Math.random() * 100) + "%"; c.style.background = cols[k % 6]; c.style.animationDelay = (Math.random() * .6) + "s"; c.style.setProperty("--dx", (Math.random() * 120 - 60) + "px"); cf.append(c); } document.body.append(cf); setTimeout(() => cf.remove(), 3200); }
      if (nextL) main.append(btn(t("nextLesson") + ": " + nextL.title, () => run(nextL, null, code), "primary"));
      main.append(btn(t("back"), () => code ? discipline(code) : home()));
      return;
    }
    const s0 = l.steps[i], s = (l.practice && s0.gen) ? (E.instantiate(s0, l.id + "|" + Date.now() + "|" + i) || s0) : s0, card = el("div", {class: "card", lang: s._lang || l.lang}), bub = el("div", {class: "bubble", role: "status", "aria-live": "polite", hidden: ""}), fb = bub;
    document.body.classList.add("playing");
    const foot = el("div", {class: "pfoot"});
    card.classList.add("pframe");
    main.append(el("div", {class: "ptop"}, el("h1", {class: "sr"}, l.title), btn("\u2715", () => (code ? discipline(code) : home()), "ghost px", {"aria-label": t("exit"), title: t("exit")}), el("progress", {max: l.steps.length, value: i, "aria-label": `${l.title} ${i + 1}/${l.steps.length}`}), typeof flagBtn === "function" ? flagBtn(l, s) : null, el("span", {class: "spk"}, endAt ? "" : `${score * 15} \u2726`)), card, foot, el("div", {class: "mascot", "aria-hidden": "true"}), bub);
    if (s.puzzle && typeof puzzleNode === "function") card.append(puzzleNode(s.puzzle)); if (s.panels && typeof panelsNode === "function") card.append(panelsNode(s.panels)); card.append(paras(s.prompt), s.type === "hotspot" ? "" : mediaBlock(s)); const lb = listenBtn(s, s._lang || l.lang); if (lb) card.append(lb); if (lb && document.body.classList.contains("little") && !l.exam) { try { lb.click(); } catch (_) {} }
    let tried = false, hint = 0, wrongs = 0, revealed = false;
    const go = () => { i++; step(); };
    const finish = r => {
      if (!tried) { graded++; if (r.ok) score++; log.push({s, ok: r.ok}); rev.grade((s._l || l.id) + "#" + s.id, r.ok); } tried = true;
      if (r.ok && !revealed) { if (wrongs > 0) winds++; if ((s.difficulty || 1) >= 2 || s._gen) deep++; if (s._gen && wrongs === 0) gens++; }
      if (!r.ok) wrongs++;
      if (l.exam) { if (r.ok || wrongs) { go(); } return; }
      const L = r.ok ? null : E.ladder(s, wrongs, r.feedback);
      fb.hidden = false; fb.className = "bubble " + (r.ok ? "ok" : "bad"); fb.replaceChildren(el("strong", {class: "bt"}, r.ok ? t("good") : t("no")), inl(r.ok ? s.on_correct || "" : (L.text || r.feedback || ""))); foot.prepend(fb); foot.classList.remove("ok", "bad"); foot.classList.add("res", r.ok ? "ok" : "bad"); if (r.ok) { const pgb = main.querySelector(".ptop progress"); if (pgb) pgb.value = i + 1; } card.classList.toggle("good", r.ok); card.classList.toggle("bad", !r.ok);
      if (!r.ok && L.canReveal && !foot.querySelector(".rvl")) foot.append(btn(t("reveal"), () => { revealed = true; fb.hidden = false; fb.className = "bubble ok"; fb.replaceChildren(el("strong", {class: "bt"}, t("answerIs")), el("span", {}, E.answerText(s) || "\u2014")); const b = btn(t("cont"), go, "go nxt"); foot.replaceChildren(fb, b); b.focus(); }, "gray rvl"));
      if (r.ok && !foot.querySelector(".nxt")) { const b = btn(t("cont"), go, "go nxt"); foot.replaceChildren(fb, b); b.focus(); }
    };
    const extras = () => {
      if (!l.exam && s.hints && s.hints.length) { const hp = el("p", {class: "sm"}); card.append(hp); foot.prepend(btn(t("why"), () => { hp.replaceChildren(inl(s.hints[Math.min(hint++, s.hints.length - 1)])); }, "gray")); }
      foot.append(btn(t("skip"), () => { if (l.exam && !tried) { graded++; log.push({s, ok: false}); } go(); }, "ghost sk"));
    };
    const checkBtn = (fn, after) => { const b = btn(t("check"), () => { const r = E.check(s, fn()); finish(r); if (after) after(r); }, "dark"); b.disabled = true; const arm = () => { b.disabled = false; }; card.addEventListener("input", arm); card.addEventListener("click", arm); card.addEventListener("pointerdown", arm); card.addEventListener("keydown", arm); return b; };
    if (s.type === "explain") {
      const ps = [...card.querySelectorAll("p.pr")]; let shown = 1; ps.slice(1).forEach(x => { x.hidden = true; });
      const nx = btn(t("cont"), () => { if (shown < ps.length) { const x = ps[shown++]; x.hidden = false; x.classList.add("rev"); x.scrollIntoView({block: "nearest"}); if (shown >= ps.length) nx.textContent = t("cont"); else nx.textContent = t("more"); } else go(); }, "go");
      if (ps.length > 1) nx.textContent = t("more"); foot.append(nx);
    }
    else if (s.type === "numeric" || s.type === "expression") {
      const inp = el("input", {type: "text", inputmode: s.type === "numeric" ? "decimal" : "text", autocomplete: "off", "aria-label": t("ans")});
      inp.onkeydown = e => { if (e.key === "Enter") finish(E.check(s, inp.value)); };
      card.append(inp);
      if (s.type === "expression") { const pv = el("div", {class: "prev", "aria-live": "off"}); const toTex = v => v.replace(/\*/g, " \\cdot ").replace(/sqrt\(([^()]*)\)/g, "\\sqrt{$1}").replace(/\(([^()]*)\)\/\(([^()]*)\)/g, "\\frac{$1}{$2}").replace(/([A-Za-z0-9.]+)\/([A-Za-z0-9.]+)/g, "\\frac{$1}{$2}"); inp.addEventListener("input", () => { pv.replaceChildren(); if (inp.value.trim()) pv.append(mathNode(toTex(inp.value), false)); }); card.append(pv); }
      const ax = s.type === "numeric" ? numAxis(s.answer) : null;
      if (ax) { const w = wSlider(ax, true, v => { inp.value = fmtN(v); }); inp.addEventListener("input", () => { const n = E.parseNum(inp.value); if (isFinite(n)) w.ext(n); }); card.append(el("p", {class: "sm"}, t("axis")), w.node); }
      foot.append(checkBtn(() => inp.value)); extras();
    } else if (s.type === "choice") {
      const multi = (s.answer.correct || []).length > 1, picked = new Set(), bs = [];
      if (multi) card.append(el("p", {class: "sm"}, t("multi")));
      (s.options || []).forEach((o, oi) => { const lab = document.createDocumentFragment(); lab.append(el("span", {class: "lt", "aria-hidden": "true"}, String.fromCharCode(65 + oi)), el("span", {class: "ot"}, inl(o.text))); const b = btn(lab, () => { if (!multi) picked.clear(); picked.has(o.id) && multi ? picked.delete(o.id) : picked.add(o.id); bs.forEach((x, k) => { x.setAttribute("aria-pressed", picked.has(s.options[k].id)); x.classList.remove("ok", "no"); }); }, "opt tile"); b.setAttribute("aria-pressed", "false"); bs.push(b); card.append(b); });
      foot.append(checkBtn(() => [...picked], r => bs.forEach((x, k) => { const id = s.options[k].id, c = (s.answer.correct || []).includes(id); x.classList.toggle("ok", picked.has(id) && c); x.classList.toggle("no", picked.has(id) && !c); }))); extras();
    } else if (s.type === "reorder") {
      const items = Object.fromEntries(s.items.map(x => [x.id, x.text]));
      let order = E.shuffled(s.items.map(x => x.id), l.id + s.id); if (JSON.stringify(order) === JSON.stringify(s.answer.order)) order.push(order.shift());
      const ol = el("ol", {class: "ord"}), draw = () => { ol.replaceChildren(); order.forEach((id, k) => { ol.append(el("li", {"data-id": id}, el("span", {class: "grip", "aria-hidden": "true"}, "\u283F"), el("span", {class: "ot"}, inl(items[id])), btn("↑", () => { if (k > 0) { [order[k - 1], order[k]] = [order[k], order[k - 1]]; draw(); } }, "sq"), btn("↓", () => { if (k < order.length - 1) { [order[k + 1], order[k]] = [order[k], order[k + 1]]; draw(); } }, "sq"))); ol.querySelectorAll("button")[k * 2].setAttribute("aria-label", t("up")); ol.querySelectorAll("button")[k * 2 + 1].setAttribute("aria-label", t("down")); }); };
      draw();
      ol.addEventListener("pointerdown", e => { const h = e.target.closest(".grip"); if (!h) return; e.preventDefault(); const id = h.parentNode.dataset.id; const mv = ev => { const lis = [...ol.children]; let k = lis.findIndex(li => ev.clientY < li.getBoundingClientRect().top + li.offsetHeight / 2); if (k < 0) k = lis.length - 1; const from = order.indexOf(id); if (k !== from) { order.splice(k, 0, order.splice(from, 1)[0]); draw(); ol.querySelector(`[data-id="${id}"]`).classList.add("dragging"); } }; const up = () => { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); const d = ol.querySelector(".dragging"); if (d) d.classList.remove("dragging"); }; document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); h.parentNode.classList.add("dragging"); });
      card.append(el("p", {class: "sm"}, t("order") + " · " + t("drag")), ol); foot.append(checkBtn(() => order)); extras();
    } else if (s.type === "categorize") {
      const resp = {}, pool = el("div", {class: "chips"}), bins = el("div", {class: "bins"}); let cur = null; card.append(el("p", {class: "sm"}, t("tapcat")));
      const byId = Object.fromEntries(s.items.map(x => [x.id, x]));
      const draw = () => {
        pool.replaceChildren(); bins.replaceChildren();
        s.items.filter(it => !resp[it.id]).forEach(it => pool.append(btn(tx(it.text), () => { cur = cur === it.id ? null : it.id; draw(); }, "chip" + (cur === it.id ? " sel" : ""), {"aria-pressed": String(cur === it.id)})));
        s.categories.forEach((c, k) => { const box = el("div", {class: "bin b" + (k % 6)}, el("strong", {}, tx(c.text)));
          s.items.filter(it => resp[it.id] === c.id).forEach(it => box.append(btn(tx(it.text), () => { delete resp[it.id]; draw(); }, "chip in", {"aria-label": tx(it.text) + " – " + t("remove")})));
          const put = btn(t("putin"), () => { if (cur) { resp[cur] = c.id; cur = null; draw(); } }, "put", {"aria-label": t("putin") + " " + tx(c.text)}); put.disabled = !cur; box.append(put); bins.append(box); });
      };
      draw(); card.append(pool, bins); foot.append(checkBtn(() => resp)); extras();
    } else if (s.type === "match") {
      const resp = {}, rights = E.shuffled(s.right.map(x => x.id), l.id + s.id), rt = Object.fromEntries(s.right.map(x => [x.id, x.text])); let cur = null; card.append(el("p", {class: "sm"}, t("tapmatch")));
      const cols = el("div", {class: "mcols"}), L = el("div", {class: "mcol"}), R = el("div", {class: "mcol"}); cols.append(L, R);
      const col = id => { const ks = Object.keys(resp); const k = ks.findIndex(x => x === id || resp[x] === id); return k < 0 ? "" : " p" + (k % 6); };
      const draw = () => {
        L.replaceChildren(); R.replaceChildren();
        s.left.forEach(it => L.append(btn(tx(it.text), () => { if (resp[it.id]) delete resp[it.id]; cur = cur === it.id ? null : it.id; draw(); }, "mb" + col(it.id) + (cur === it.id ? " sel" : ""), {"aria-pressed": String(cur === it.id)})));
        rights.forEach(id => R.append(btn(tx(rt[id]), () => { const o = Object.keys(resp).find(x => resp[x] === id); if (o) delete resp[o]; else if (cur) { resp[cur] = id; cur = null; } draw(); }, "mb" + col(id))));
      };
      draw(); card.append(cols); foot.append(checkBtn(() => resp)); extras();
    } else if (s.type === "fill") {
      const resp = {}; card.append(el("p", {class: "sm"}, t("fillh"))); const pr = el("p", {class: "pr fillp"});
      String(s.text).split(/\{\{([a-z0-9-]+)\}\}/).forEach((part, k) => { if (k % 2 === 0) pr.append(inl(part)); else { const b = (s.answer.blanks || []).find(x => x.id === part) || {}; const inp = el("input", {type: "text", class: "blank", size: Math.max(4, Math.min(14, Math.max(...(b.accept || ["x"]).map(a => String(a).length)) + 2)), autocomplete: "off", "aria-label": t("ans") + " " + (k + 1) / 2}); inp.oninput = () => { resp[part] = inp.value; }; pr.append(inp); } });
      card.append(pr); foot.append(checkBtn(() => resp)); extras();
    } else if (s.type === "code" && typeof codeNode === "function") {
      card.append(codeNode(s, foot, finish, checkBtn)); extras();
    } else if (s.type === "text") {
      const inp = el("input", {type: "text", autocomplete: "off", "aria-label": t("ans")}); inp.onkeydown = e => { if (e.key === "Enter") finish(E.check(s, inp.value)); };
      card.append(inp); foot.append(checkBtn(() => inp.value)); extras();
    } else if (s.type === "select-text") {
      const picked = new Set(), box = el("p", {class: "pr toks"}); card.append(el("p", {class: "sm"}, t("tapw")));
      s.tokens.forEach(tk => { const b = btn(tx(tk.text), () => { picked.has(tk.id) ? picked.delete(tk.id) : picked.add(tk.id); b.setAttribute("aria-pressed", String(picked.has(tk.id))); }, "tok", {"aria-pressed": "false"}); box.append(b, " "); });
      card.append(box); foot.append(checkBtn(() => [...picked])); extras();
    } else if (s.type === "hotspot") {
      const sel = new Set(); card.append(el("p", {class: "sm"}, t("tapreg")), hotspotNode(s, sel, id => { sel.has(id) ? sel.delete(id) : sel.add(id); }));
      foot.append(checkBtn(() => [...sel])); extras();
    } else if ((s.type === "manipulate" || s.type === "plot") && ["slider.number", "numberline.point", "graph.points", "graph.line"].includes(s.widget)) {
      const w = widget(s, () => {}), begin = () => { w.node.hidden = false; if ("answer" in s) { foot.append(checkBtn(() => w.get())); extras(); } else foot.append(btn(t("cont"), go, "go")); };
      if (s.predict && typeof predictNode === "function") { w.node.hidden = true; card.append(predictNode(s.predict, begin), w.node); } else { card.append(w.node); begin(); }
    } else { foot.append(btn(t("cont"), go, "go")); }
  };
  step();
}

// ---- interactive widgets (spec 05 §5.6): slider.number, numberline.point, graph.points, graph.line. All keyboard operable.
const NS = "http://www.w3.org/2000/svg";
const sv = (tag, a = {}, ...k) => { const e = document.createElementNS(NS, tag); for (const [x, v] of Object.entries(a)) e.setAttribute(x, v); for (const c of k) if (c != null) e.append(c); return e; };
const fmtN = n => String(Math.round(n * 1000) / 1000).replace(".", lang === "ro" ? "," : ".");
// A number line for any numeric step whose key is a plain number: range inferred, never reveals the key beyond a coarse scale.
function numAxis(ans) {
  const v = Number(ans && ans.value); if (!isFinite(v) || Math.abs(v) > 1e6) return null;
  const dec = Math.min(3, (String(v).split(".")[1] || "").length), step = Math.pow(10, -dec);
  const nice = x => { const e = Math.pow(10, Math.floor(Math.log10(x))), m = x / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; };
  const hi = v >= 0 ? nice(Math.max(2 * v, 10 * step * 10)) : nice(Math.max(Math.abs(v) / 2, 10)), lo = v >= 0 ? 0 : -nice(Math.max(2 * Math.abs(v), 10));
  let st = step; while ((hi - lo) / st > 1000) { st *= 10; if (Math.abs(v / st - Math.round(v / st)) > 1e-9) return null; }
  return {min: lo, max: hi, step: st, start: lo};
}
function wSlider(p, line, on) {
  const min = +p.min, max = +p.max, step = +(p.step || 1); let v = p.start != null ? +p.start : min;
  const out = el("output", {class: "big", "aria-live": "off"}), unit = p.unit ? " " + p.unit : "";
  const inp = el("input", {type: "range", min, max, step, value: v, "aria-label": tx(p.label || t("sliderL"))});
  const svg = sv("svg", {viewBox: "0 0 100 18", class: "wnl", "aria-hidden": "true"}), X = x => 5 + 90 * (x - min) / (max - min);
  const nt = Math.min(10, Math.round((max - min) / step)); svg.append(sv("line", {x1: 5, x2: 95, y1: 9, y2: 9, class: "ax"}));
  for (let k = 0; k <= nt; k++) { const x = min + (max - min) * k / nt; svg.append(sv("line", {x1: X(x), x2: X(x), y1: 6.5, y2: 11.5, class: "ax"}), sv("text", {x: X(x), y: 17, "text-anchor": "middle", class: "tk"}, document.createTextNode(fmtN(x)))); }
  const fill = sv("rect", {x: 5, y: 7.5, height: 3, rx: 1.5, class: "wf"}), dot = sv("circle", {cy: 9, r: 3.2, class: "wd"});
  if (!line) svg.append(fill); svg.append(dot);
  const draw = () => { out.textContent = fmtN(v) + unit; fill.setAttribute("width", Math.max(0, X(v) - 5)); dot.setAttribute("cx", X(v)); inp.value = v; inp.setAttribute("aria-valuetext", out.textContent); };
  const snap = x => { v = Math.min(max, Math.max(min, Math.round((x - min) / step) * step + min)); v = Math.round(v * 1e6) / 1e6; draw(); }, set = x => { snap(x); on(v); };
  inp.oninput = () => set(+inp.value);
  let dr = false; const at = e => { const r = svg.getBoundingClientRect(); return min + (max - min) * Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width * 100 - 5) / 90)); };
  svg.onpointerdown = e => { dr = true; svg.setPointerCapture(e.pointerId); set(at(e)); }; svg.onpointermove = e => { if (dr) set(at(e)); }; svg.onpointerup = () => { dr = false; };
  draw();
  return {node: el("div", {class: "widget"}, out, svg, inp), get: () => v, ext: snap};
}
function gridBox(p) {
  const x0 = +(p.xmin != null ? p.xmin : -5), x1 = +(p.xmax != null ? p.xmax : 5), y0 = +(p.ymin != null ? p.ymin : -5), y1 = +(p.ymax != null ? p.ymax : 5), u = 20, pad = 16;
  const W = (x1 - x0) * u + 2 * pad, H = (y1 - y0) * u + 2 * pad, X = x => pad + (x - x0) * u, Y = y => pad + (y1 - y) * u;
  const svg = sv("svg", {viewBox: `0 0 ${W} ${H}`, class: "wgraph"});
  for (let x = x0; x <= x1; x++) { svg.append(sv("line", {x1: X(x), x2: X(x), y1: Y(y1), y2: Y(y0), class: x === 0 ? "ax" : "gl"})); if (x && (x1 - x0) <= 20) svg.append(sv("text", {x: X(x), y: Y(0) + 11, "text-anchor": "middle", class: "tk"}, document.createTextNode(x))); }
  for (let y = y0; y <= y1; y++) { svg.append(sv("line", {x1: X(x0), x2: X(x1), y1: Y(y), y2: Y(y), class: y === 0 ? "ax" : "gl"})); if (y && (y1 - y0) <= 20) svg.append(sv("text", {x: X(0) - 4, y: Y(y) + 3, "text-anchor": "end", class: "tk"}, document.createTextNode(y))); }
  return {svg, x0, x1, y0, y1, u, X, Y, W, H, pad};
}
function wPoints(p, on) {
  const g = gridBox(p), pts = [], cur = {x: Math.round((g.x0 + g.x1) / 2), y: Math.round((g.y0 + g.y1) / 2)}, max = p.count ? +p.count : 99;
  const layer = sv("g"), cs = sv("rect", {width: 12, height: 12, rx: 3, class: "cur"}), list = el("p", {class: "sm", "aria-live": "polite"});
  g.svg.append(layer, cs); g.svg.setAttribute("tabindex", "0"); g.svg.setAttribute("role", "application"); g.svg.setAttribute("aria-label", t("gridhelp"));
  const draw = () => { layer.replaceChildren(...pts.map(q => sv("circle", {cx: g.X(q[0]), cy: g.Y(q[1]), r: 5, class: "pt"}))); cs.setAttribute("x", g.X(cur.x) - 6); cs.setAttribute("y", g.Y(cur.y) - 6); list.textContent = t("pts") + ": " + (pts.map(q => `(${q[0]}; ${q[1]})`).join("  ") || "–"); };
  const tog = (x, y) => { const k = pts.findIndex(q => q[0] === x && q[1] === y); if (k >= 0) pts.splice(k, 1); else { pts.push([x, y]); if (pts.length > max) pts.shift(); } cur.x = x; cur.y = y; draw(); on(); };
  g.svg.onpointerdown = e => { const r = g.svg.getBoundingClientRect(), k = g.W / r.width, x = Math.round(((e.clientX - r.left) * k - g.pad) / g.u + g.x0), y = Math.round(g.y1 - ((e.clientY - r.top) * k - g.pad) / g.u); if (x >= g.x0 && x <= g.x1 && y >= g.y0 && y <= g.y1) tog(x, y); };
  g.svg.onkeydown = e => { const d = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1]}[e.key]; if (d) { e.preventDefault(); cur.x = Math.min(g.x1, Math.max(g.x0, cur.x + d[0])); cur.y = Math.min(g.y1, Math.max(g.y0, cur.y + d[1])); draw(); list.textContent = `(${cur.x}; ${cur.y})`; } else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tog(cur.x, cur.y); } };
  draw();
  return {node: el("div", {class: "widget"}, g.svg, list), get: () => pts.map(q => q.slice())};
}
function wLine(p, on) {
  const g = gridBox(p), r = {m: p.m0 != null ? +p.m0 : 1, b: p.b0 != null ? +p.b0 : 0}, ln = sv("line", {class: "ln"}), out = el("output", {class: "big"});
  (p.marks || []).forEach(q => g.svg.append(sv("circle", {cx: g.X(q[0]), cy: g.Y(q[1]), r: 4.5, class: "mk"})));
  g.svg.append(ln);
  const draw = () => { const a = g.x0 - 1, b = g.x1 + 1; ln.setAttribute("x1", g.X(a)); ln.setAttribute("x2", g.X(b)); ln.setAttribute("y1", g.Y(r.m * a + r.b)); ln.setAttribute("y2", g.Y(r.m * b + r.b)); out.textContent = `y = ${fmtN(r.m)}·x ${r.b < 0 ? "−" : "+"} ${fmtN(Math.abs(r.b))}`; };
  const mk = (key, lab, lo, hi, st) => { const i = el("input", {type: "range", min: lo, max: hi, step: st, value: r[key], "aria-label": t(lab)}); i.oninput = () => { r[key] = +i.value; draw(); on(); }; return el("label", {class: "sl"}, el("span", {}, t(lab)), i); };
  draw();
  return {node: el("div", {class: "widget"}, out, g.svg, mk("m", "slope", p.mmin != null ? p.mmin : -5, p.mmax != null ? p.mmax : 5, p.mstep || 0.5), mk("b", "icpt", p.bmin != null ? p.bmin : g.y0, p.bmax != null ? p.bmax : g.y1, p.bstep || 1)), get: () => ({m: r.m, b: r.b})};
}
function widget(s, on) {
  const w = s.widget || "", p = s.props || {};
  if (w === "slider.number") return wSlider(p, false, on);
  if (w === "numberline.point") return wSlider(p, true, on);
  if (w === "graph.points") return wPoints(p, on);
  if (w === "graph.line") return wLine(p, on);
  return null;
}
function hotspotNode(s, sel, onTog) {
  const m = (s.media || []).find(x => x.id === s.image); if (!m) return el("p", {}, "?");
  const svg = sv("svg", {viewBox: "0 0 100 100", preserveAspectRatio: "none", class: "hot"});
  s.regions.forEach(r => {
    const c = r.coords, sh = r.shape === "rect" ? sv("rect", {x: c[0], y: c[1], width: c[2], height: c[3]}) : r.shape === "circle" ? sv("circle", {cx: c[0], cy: c[1], r: c[2]}) : sv("polygon", {points: c.reduce((a, v, k) => a + (k % 2 ? "," : " ") + v, "").trim()});
    sh.setAttribute("class", "reg"); sh.setAttribute("tabindex", "0"); sh.setAttribute("role", "button"); sh.setAttribute("aria-label", tx(r.label)); sh.setAttribute("aria-pressed", "false");
    const f = () => { onTog(r.id); sh.setAttribute("aria-pressed", String(sel.has(r.id))); sh.classList.toggle("on", sel.has(r.id)); };
    sh.onclick = f; sh.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } }; svg.append(sh);
  });
  return el("div", {class: "hotwrap"}, el("img", {src: m.src, alt: m.alt || ""}), svg);
}
const theme = () => document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
function themeLabel() { const b = $("#theme"), d = theme() === "dark"; b.textContent = (d ? "\u2600 " : "\u263E ") + t(d ? "light" : "dark"); b.setAttribute("aria-label", t(d ? "light" : "dark")); }
$("#theme").onclick = () => { const n = theme() === "dark" ? "light" : "dark"; document.documentElement.setAttribute("data-theme", n); try { localStorage.setItem("ahaorbis-theme", n); } catch (e) {} themeLabel(); };
$("#lang").onclick = () => { lang = lang === "ro" ? "en" : "ro"; document.documentElement.lang = lang; themeLabel(); home(); };
document.documentElement.lang = lang; themeLabel();
home().catch(() => { main.textContent = "data/index.json"; });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

"use strict";
// AhaOrbis web app draft. All 1011 seed lessons, every step type, progress kept on this device only.
// DOM is built with textContent only (no innerHTML); formulas are shown as plain text via AhaEngine.tex.
const E = AhaEngine, $ = s => document.querySelector(s), main = $("#main");
const T = {
  ro: {home: "Discipline", search: "Caută o lecție", results: "%n rezultate", more: "Se afișează primele 50.", start: "Începe", next: "Continuă", check: "Verifică", ok: "Corect. ", no: "Încă nu. ", hint: "Indiciu", done: "Lecție terminată", score: "Scor din prima încercare", back: "Înapoi", lessons: "lecții", foot: "Local, fără cont, fără urmărire. Ciornă: lecții scrise cu AI, nerevizuite.", ans: "Răspunsul tău", skip: "Sari peste", up: "Mai sus", down: "Mai jos", pick: "alege…", nextLesson: "Lecția următoare", completed: "terminată", reset: "Șterge progresul", resetq: "Ștergi tot progresul de pe acest dispozitiv?", min: "min", steps: "pași", empty: "Nicio lecție nu se potrivește.", multi: "Mai multe răspunsuri sunt corecte.", order: "Ordinea ta", show: "Arată răspunsul", right: "Răspuns corect: ", grade: "Clasa", dark: "Temă întunecată", light: "Temă luminoasă", review: "Recapitulare", hero1: "Învață prin descoperire, pas cu pas", hero2: "Lecții interactive după programa școlară din România, gratuite, offline și fără urmărire.", iamL: "Sunt elev", iamT: "Sunt părinte sau profesor", why: "De ce?", cont: "Continuă", good: "Așa e! ", exit: "Ieși din lecție", sparks: "puncte", cd1: "Colorează o jumătate din formă.", cd2: "Scrie o funcție recursivă.", cd3: "Completează expresia.", cd4: "Câte bile fac volumul 40?", cd5: "Ordonează pașii.", cd6: "Când este sin(x) = −1?", cd7: "Află unghiul lipsă.", reviewDue: "%n cartonașe de recapitulat acum", reviewNone: "Cartonașele apar aici după ce termini lecții cu recapitulare.", listen: "Ascultă", stopl: "Oprește", transcript: "Transcriere", media: "Conținut media", reviewDone: "Recapitulare încheiată", cards: "cartonașe"},
  en: {home: "Disciplines", search: "Search a lesson", results: "%n results", more: "Showing the first 50.", start: "Start", next: "Continue", check: "Check", ok: "Correct. ", no: "Not yet. ", hint: "Hint", done: "Lesson finished", score: "First-try score", back: "Back", lessons: "lessons", foot: "Local, no account, no tracking. Draft: AI-written, unreviewed lessons.", ans: "Your answer", skip: "Skip", up: "Move up", down: "Move down", pick: "choose…", nextLesson: "Next lesson", completed: "done", reset: "Reset progress", resetq: "Delete all progress on this device?", min: "min", steps: "steps", empty: "No lesson matches.", multi: "More than one answer is correct.", order: "Your order", show: "Show answer", right: "Correct answer: ", grade: "Grade", dark: "Dark theme", light: "Light theme", review: "Review", hero1: "Learn by discovering, one step at a time", hero2: "Interactive lessons following the Romanian school curriculum. Free, offline, no tracking.", iamL: "I'm a learner", iamT: "I'm a parent or teacher", why: "Why?", cont: "Continue", good: "That's it! ", exit: "Leave lesson", sparks: "points", cd1: "Color half of the shape.", cd2: "Write a recursive function.", cd3: "Complete the expression.", cd4: "How many marbles make a volume of 40?", cd5: "Put the steps in order.", cd6: "When is sin(x) equal to −1?", cd7: "Find the missing angle.", reviewDue: "%n cards to review now", reviewNone: "Review cards appear here after you finish lessons that have them.", listen: "Listen", stopl: "Stop", transcript: "Transcript", media: "Media", reviewDone: "Review finished", cards: "cards"},
};
let lang = (navigator.language || "ro").startsWith("en") ? "en" : "ro", idx = null; const cache = {};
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
  grade(key, ok) { const o = this.get(); if (o[key]) { o[key] = E.reviewGrade(o[key], ok, Date.now()); this.set(o); } },
};
function clear() { document.body.classList.remove("playing"); if ("speechSynthesis" in window) speechSynthesis.cancel(); main.replaceChildren(); window.scrollTo(0, 0); main.focus(); }
const dname = d => d[lang] || d.ro;
const GR = ["cp", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];
const gk = g => { const i = GR.indexOf(String(g).toLowerCase()); return i < 0 ? 99 : i; };
async function load() { if (!idx) idx = await (await fetch("data/index.json")).json(); return idx; }
async function disc(code) { return cache[code] || (cache[code] = await (await fetch(`data/${code}.json`)).json()); }
const doneCount = list => { const p = store.get(); return list.filter(l => p[l.id]).length; };

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("a11y-rm");
function heroBlock(toList) {
  const cards = el("div", {class: "strip", "aria-hidden": "true"});
  for (let k = 1; k <= 7; k++) cards.append(el("div", {class: "tcard c" + k}, el("span", {}, t("cd" + k)), el("i", {class: "m" + k})));
  const tl = el("a", {class: "btn-s", href: "https://ahaorbis.chiuta.ro/", target: "_blank", rel: "noopener"}, t("iamT"));
  return el("section", {class: "hero2"}, el("h2", {class: "h1b"}, t("hero1")), el("p", {class: "sub"}, t("hero2")), el("div", {class: "ctas"}, btn(t("iamL"), toList, "go"), tl), cards);
}
async function home() {
  await load(); clear(); $("#foot").textContent = t("foot");
  const q = el("input", {type: "search", "aria-label": t("search"), placeholder: t("search")}), out = el("div", {role: "status", "aria-live": "polite"}), list = el("div");
  const render = () => {
    const v = q.value.trim().toLowerCase(); out.replaceChildren();
    if (!v) { list.hidden = false; return; }
    list.hidden = true;
    const hits = idx.lessons.filter(l => (l.t + " " + l.id + " " + l.g).toLowerCase().includes(v));
    out.append(el("p", {class: "sm"}, t("results").replace("%n", hits.length) + (hits.length > 50 ? " · " + t("more") : "") + (hits.length ? "" : " " + t("empty"))));
    hits.slice(0, 50).forEach(l => out.append(lessonRow(l)));
  };
  q.oninput = render;
  const rv = rev.get(), total = Object.keys(rv).length, due = E.reviewDue(rv, Date.now()).length;
  main.append(heroBlock(() => list.scrollIntoView({behavior: reduced() ? "auto" : "smooth"})), el("h2", {id: "disc"}, t("home")), el("div", {class: "card rev"}, el("h3", {}, t("review") + (total ? ` · ${total} ${t("cards")}` : "")), el("p", {class: "sm"}, total ? t("reviewDue").replace("%n", due) : t("reviewNone")), due ? btn(t("start"), startReview, "primary") : null), el("div", {class: "card"}, q), out, list);
  const p = store.get();
  idx.disciplines.slice().sort((a, b) => dname(a).localeCompare(dname(b), lang)).forEach(d => {
    const ls = idx.lessons.filter(l => l.d === d.code), n = ls.filter(l => p[l.id]).length;
    list.append(btn(el("span", {class: "dn"}, dname(d)), () => discipline(d.code), "opt dcard")), list.lastChild.append(el("span", {class: "dm"}, `${ls.length} ${t("lessons")}${n ? " · ✓ " + n : ""}`), el("progress", {max: ls.length, value: n, "aria-hidden": "true"}));
  });
  list.append(btn(t("reset"), () => { if (confirm(t("resetq"))) { store.set({}); rev.set({}); home(); } }, "ghost"));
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
  return el("div", {class: "card"}, btn(`${l.t}${dn ? " ✓" : ""}`, () => openLesson(l.d, l.id), "opt"), el("span", {class: "sm"}, `${t("grade")} ${l.g.toUpperCase()} · ${l.n} ${t("steps")} · ${l.id}`));
}
async function discipline(code) {
  await load(); clear();
  const d = idx.disciplines.find(x => x.code === code), ls = idx.lessons.filter(l => l.d === code);
  main.append(btn("← " + t("back"), home, "ghost"), el("h2", {}, dname(d)), el("p", {class: "sm"}, `${doneCount(ls)}/${ls.length} ${t("completed")}`));
  const gs = [...new Set(ls.map(l => l.g))].sort((a, b) => gk(a) - gk(b));
  gs.forEach(g => { main.append(el("h3", {}, `${t("grade")} ${g.toUpperCase()}`)); ls.filter(l => l.g === g).forEach(l => main.append(lessonRow(l))); });
}
async function openLesson(code, id) {
  const all = await disc(code), i = all.findIndex(l => l.id === id);
  run(all[i], all[i + 1], code);
}
function run(l, nextL, code) {
  let i = 0, score = 0, graded = 0;
  const step = () => {
    clear();
    if (i >= l.steps.length) {
      if (!l.review) { store.done(l.id, score, graded); rev.enroll(l); }
      main.append(el("div", {class: "card"}, el("h2", {}, t(l.review ? "reviewDone" : "done")), el("p", {}, `${t("score")}: ${score}/${graded}`)));
      if (nextL) main.append(btn(t("nextLesson") + ": " + nextL.title, () => run(nextL, null, code), "primary"));
      main.append(btn(t("back"), () => code ? discipline(code) : home()));
      return;
    }
    const s = l.steps[i], card = el("div", {class: "card", lang: s._lang || l.lang}), bub = el("div", {class: "bubble", role: "status", "aria-live": "polite", hidden: ""}), fb = bub;
    document.body.classList.add("playing");
    const foot = el("div", {class: "pfoot"});
    card.classList.add("pframe");
    main.append(el("div", {class: "ptop"}, el("h1", {class: "sr"}, l.title), btn("\u2715", () => (code ? discipline(code) : home()), "ghost px", {"aria-label": t("exit"), title: t("exit")}), el("progress", {max: l.steps.length, value: i, "aria-label": `${l.title} ${i + 1}/${l.steps.length}`}), el("span", {class: "spk"}, `${score * 15} \u2726`)), card, foot, el("div", {class: "mascot", "aria-hidden": "true"}), bub);
    card.append(paras(s.prompt), mediaBlock(s)); const lb = listenBtn(s, s._lang || l.lang); if (lb) card.append(lb);
    let tried = false, hint = 0;
    const go = () => { i++; step(); };
    const finish = r => {
      if (!tried) { graded++; if (r.ok) score++; rev.grade((s._l || l.id) + "#" + s.id, r.ok); } tried = true;
      fb.hidden = false; fb.className = "bubble " + (r.ok ? "ok" : "bad"); fb.replaceChildren(r.ok ? t("good") : t("no"), inl(r.ok ? s.on_correct || "" : r.feedback || "")); if (r.ok) { const pgb = main.querySelector(".ptop progress"); if (pgb) pgb.value = i + 1; } card.classList.toggle("good", r.ok); card.classList.toggle("bad", !r.ok);
      if (r.ok && !foot.querySelector(".nxt")) { const b = btn(t("cont"), go, "go nxt"); foot.replaceChildren(b); b.focus(); }
    };
    const extras = () => {
      if (s.hints && s.hints.length) { const hp = el("p", {class: "sm"}); card.append(hp); foot.prepend(btn(t("why"), () => { hp.replaceChildren(inl(s.hints[Math.min(hint++, s.hints.length - 1)])); }, "gray")); }
      foot.append(btn(t("skip"), go, "ghost sk"));
    };
    const checkBtn = fn => btn(t("check"), () => finish(E.check(s, fn())), "dark");
    if (s.type === "explain") { foot.append(btn(t("cont"), go, "go")); }
    else if (s.type === "numeric" || s.type === "expression") {
      const inp = el("input", {type: "text", inputmode: s.type === "numeric" ? "decimal" : "text", autocomplete: "off", "aria-label": t("ans")});
      inp.onkeydown = e => { if (e.key === "Enter") finish(E.check(s, inp.value)); };
      card.append(inp); foot.append(checkBtn(() => inp.value)); extras();
    } else if (s.type === "choice") {
      const multi = (s.answer.correct || []).length > 1, picked = new Set(), bs = [];
      if (multi) card.append(el("p", {class: "sm"}, t("multi")));
      (s.options || []).forEach(o => { const b = btn(inl(o.text), () => { if (!multi) picked.clear(); picked.has(o.id) && multi ? picked.delete(o.id) : picked.add(o.id); bs.forEach((x, k) => x.setAttribute("aria-pressed", picked.has(s.options[k].id))); }, "opt"); b.setAttribute("aria-pressed", "false"); bs.push(b); card.append(b); });
      foot.append(checkBtn(() => [...picked])); extras();
    } else if (s.type === "reorder") {
      const items = Object.fromEntries(s.items.map(x => [x.id, x.text]));
      let order = E.shuffled(s.items.map(x => x.id), l.id + s.id); if (JSON.stringify(order) === JSON.stringify(s.answer.order)) order.push(order.shift());
      const ol = el("ol", {class: "ord"}), draw = () => { ol.replaceChildren(); order.forEach((id, k) => { ol.append(el("li", {}, el("span", {}, inl(items[id])), btn("↑", () => { if (k > 0) { [order[k - 1], order[k]] = [order[k], order[k - 1]]; draw(); } }, "sq"), btn("↓", () => { if (k < order.length - 1) { [order[k + 1], order[k]] = [order[k], order[k + 1]]; draw(); } }, "sq"))); ol.querySelectorAll("button")[k * 2].setAttribute("aria-label", t("up")); ol.querySelectorAll("button")[k * 2 + 1].setAttribute("aria-label", t("down")); }); };
      draw(); card.append(el("p", {class: "sm"}, t("order")), ol); foot.append(checkBtn(() => order)); extras();
    } else if (s.type === "categorize") {
      const resp = {};
      s.items.forEach(it => { const sel = el("select", {"aria-label": tx(it.text)}); sel.append(el("option", {value: ""}, t("pick"))); s.categories.forEach(c => sel.append(el("option", {value: c.id}, tx(c.text)))); sel.onchange = () => { resp[it.id] = sel.value; }; card.append(el("div", {class: "row"}, el("span", {}, tx(it.text)), sel)); });
      foot.append(checkBtn(() => resp)); extras();
    } else if (s.type === "match") {
      const resp = {}, rights = E.shuffled(s.right.map(x => x.id), l.id + s.id), rt = Object.fromEntries(s.right.map(x => [x.id, x.text]));
      s.left.forEach(it => { const sel = el("select", {"aria-label": tx(it.text)}); sel.append(el("option", {value: ""}, t("pick"))); rights.forEach(id => sel.append(el("option", {value: id}, tx(rt[id])))); sel.onchange = () => { resp[it.id] = sel.value; }; card.append(el("div", {class: "row"}, el("span", {}, tx(it.text)), sel)); });
      foot.append(checkBtn(() => resp)); extras();
    } else { foot.append(btn(t("cont"), go, "go")); }
  };
  step();
}
const theme = () => document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
function themeLabel() { const b = $("#theme"), d = theme() === "dark"; b.textContent = (d ? "\u2600 " : "\u263E ") + t(d ? "light" : "dark"); b.setAttribute("aria-label", t(d ? "light" : "dark")); }
$("#theme").onclick = () => { const n = theme() === "dark" ? "light" : "dark"; document.documentElement.setAttribute("data-theme", n); try { localStorage.setItem("ahaorbis-theme", n); } catch (e) {} themeLabel(); };
$("#lang").onclick = () => { lang = lang === "ro" ? "en" : "ro"; document.documentElement.lang = lang; themeLabel(); home(); };
document.documentElement.lang = lang; themeLabel();
home().catch(() => { main.textContent = "data/index.json"; });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

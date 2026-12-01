"use strict";
// AhaOrbis web app draft. All 1011 seed lessons, every step type, progress kept on this device only.
// DOM is built with textContent only (no innerHTML); formulas are shown as plain text via AhaEngine.tex.
const E = AhaEngine, $ = s => document.querySelector(s), main = $("#main");
const T = {
  ro: {home: "Discipline", search: "Caută o lecție", results: "%n rezultate", more: "Se afișează primele 50.", start: "Începe", next: "Continuă", check: "Verifică", ok: "Corect. ", no: "Încă nu. ", hint: "Indiciu", done: "Lecție terminată", score: "Scor din prima încercare", back: "Înapoi", lessons: "lecții", foot: "Local, fără cont, fără urmărire. Ciornă: lecții scrise cu AI, nerevizuite.", ans: "Răspunsul tău", skip: "Sari peste", up: "Mai sus", down: "Mai jos", pick: "alege…", nextLesson: "Lecția următoare", completed: "terminată", reset: "Șterge progresul", resetq: "Ștergi tot progresul de pe acest dispozitiv?", min: "min", steps: "pași", empty: "Nicio lecție nu se potrivește.", multi: "Mai multe răspunsuri sunt corecte.", order: "Ordinea ta", show: "Arată răspunsul", right: "Răspuns corect: ", grade: "Clasa", dark: "Temă întunecată", light: "Temă luminoasă"},
  en: {home: "Disciplines", search: "Search a lesson", results: "%n results", more: "Showing the first 50.", start: "Start", next: "Continue", check: "Check", ok: "Correct. ", no: "Not yet. ", hint: "Hint", done: "Lesson finished", score: "First-try score", back: "Back", lessons: "lessons", foot: "Local, no account, no tracking. Draft: AI-written, unreviewed lessons.", ans: "Your answer", skip: "Skip", up: "Move up", down: "Move down", pick: "choose…", nextLesson: "Next lesson", completed: "done", reset: "Reset progress", resetq: "Delete all progress on this device?", min: "min", steps: "steps", empty: "No lesson matches.", multi: "More than one answer is correct.", order: "Your order", show: "Show answer", right: "Correct answer: ", grade: "Grade", dark: "Dark theme", light: "Light theme"},
};
let lang = (navigator.language || "ro").startsWith("en") ? "en" : "ro", idx = null; const cache = {};
const t = k => T[lang][k], tx = s => E.tex(s);
const store = {
  get() { try { return JSON.parse(localStorage.getItem("ahaorbis.progress") || "{}"); } catch (_) { return {}; } },
  set(o) { try { localStorage.setItem("ahaorbis.progress", JSON.stringify(o)); } catch (_) {} },
  done(id, sc, tot) { const o = this.get(); o[id] = {sc, tot}; this.set(o); },
};
function el(tag, attrs = {}, ...kids) { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) k === "class" ? e.className = v : e.setAttribute(k, v); for (const c of kids) if (c != null) e.append(c); return e; }
const btn = (label, fn, cls = "") => { const b = el("button", {type: "button", class: cls}, label); b.onclick = fn; return b; };
const paras = text => { const f = document.createDocumentFragment(); String(text || "").trim().split(/\n\s*\n/).forEach(p => f.append(el("p", {class: "pr"}, tx(p.replace(/\*\*/g, "")))))  ; return f; };
function clear() { main.replaceChildren(); window.scrollTo(0, 0); main.focus(); }
const dname = d => d[lang] || d.ro;
const GR = ["cp", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];
const gk = g => { const i = GR.indexOf(String(g).toLowerCase()); return i < 0 ? 99 : i; };
async function load() { if (!idx) idx = await (await fetch("data/index.json")).json(); return idx; }
async function disc(code) { return cache[code] || (cache[code] = await (await fetch(`data/${code}.json`)).json()); }
const doneCount = list => { const p = store.get(); return list.filter(l => p[l.id]).length; };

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
  main.append(el("h2", {}, t("home")), el("div", {class: "card"}, q), out, list);
  const p = store.get();
  idx.disciplines.slice().sort((a, b) => dname(a).localeCompare(dname(b), lang)).forEach(d => {
    const ls = idx.lessons.filter(l => l.d === d.code), n = ls.filter(l => p[l.id]).length;
    list.append(el("div", {class: "card"}, btn(`${dname(d)} · ${ls.length} ${t("lessons")}${n ? " · ✓ " + n : ""}`, () => discipline(d.code), "opt")));
  });
  list.append(btn(t("reset"), () => { if (confirm(t("resetq"))) { store.set({}); home(); } }, "ghost"));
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
      store.done(l.id, score, graded);
      main.append(el("div", {class: "card"}, el("h2", {}, t("done")), el("p", {}, `${t("score")}: ${score}/${graded}`)));
      if (nextL) main.append(btn(t("nextLesson") + ": " + nextL.title, () => run(nextL, null, code), "primary"));
      main.append(btn(t("back"), () => discipline(code)));
      return;
    }
    const s = l.steps[i], card = el("div", {class: "card", lang: l.lang}), fb = el("p", {role: "status", "aria-live": "polite"});
    main.append(el("p", {class: "sm"}, `${l.title} · ${i + 1}/${l.steps.length}`), el("progress", {max: l.steps.length, value: i, "aria-label": "progress"}), card);
    card.append(paras(s.prompt));
    let tried = false, hint = 0;
    const go = () => { i++; step(); };
    const finish = r => {
      if (!tried) { graded++; if (r.ok) score++; } tried = true;
      fb.className = r.ok ? "ok" : "bad"; fb.textContent = (r.ok ? t("ok") + tx(s.on_correct || "") : t("no") + tx(r.feedback || ""));
      if (r.ok && !card.querySelector(".nxt")) { const b = btn(t("next"), go, "primary nxt"); card.append(b); b.focus(); }
    };
    const extras = () => {
      if (s.hints && s.hints.length) { const hp = el("p", {class: "sm"}); card.append(btn(t("hint"), () => { hp.textContent = tx(s.hints[Math.min(hint++, s.hints.length - 1)]); }), hp); }
      card.append(btn(t("skip"), go, "ghost"), fb);
    };
    const checkBtn = fn => btn(t("check"), () => finish(E.check(s, fn())), "primary");
    if (s.type === "explain") { card.append(btn(t("next"), go, "primary")); }
    else if (s.type === "numeric" || s.type === "expression") {
      const inp = el("input", {type: "text", inputmode: s.type === "numeric" ? "decimal" : "text", autocomplete: "off", "aria-label": t("ans")});
      inp.onkeydown = e => { if (e.key === "Enter") finish(E.check(s, inp.value)); };
      card.append(inp, checkBtn(() => inp.value)); extras();
    } else if (s.type === "choice") {
      const multi = (s.answer.correct || []).length > 1, picked = new Set(), bs = [];
      if (multi) card.append(el("p", {class: "sm"}, t("multi")));
      (s.options || []).forEach(o => { const b = btn(tx(o.text), () => { if (!multi) picked.clear(); picked.has(o.id) && multi ? picked.delete(o.id) : picked.add(o.id); bs.forEach((x, k) => x.setAttribute("aria-pressed", picked.has(s.options[k].id))); }, "opt"); b.setAttribute("aria-pressed", "false"); bs.push(b); card.append(b); });
      card.append(checkBtn(() => [...picked])); extras();
    } else if (s.type === "reorder") {
      const items = Object.fromEntries(s.items.map(x => [x.id, x.text]));
      let order = E.shuffled(s.items.map(x => x.id), l.id + s.id); if (JSON.stringify(order) === JSON.stringify(s.answer.order)) order.push(order.shift());
      const ol = el("ol", {class: "ord"}), draw = () => { ol.replaceChildren(); order.forEach((id, k) => { ol.append(el("li", {}, el("span", {}, tx(items[id])), btn("↑", () => { if (k > 0) { [order[k - 1], order[k]] = [order[k], order[k - 1]]; draw(); } }, "sq"), btn("↓", () => { if (k < order.length - 1) { [order[k + 1], order[k]] = [order[k], order[k + 1]]; draw(); } }, "sq"))); ol.querySelectorAll("button")[k * 2].setAttribute("aria-label", t("up")); ol.querySelectorAll("button")[k * 2 + 1].setAttribute("aria-label", t("down")); }); };
      draw(); card.append(el("p", {class: "sm"}, t("order")), ol, checkBtn(() => order)); extras();
    } else if (s.type === "categorize") {
      const resp = {};
      s.items.forEach(it => { const sel = el("select", {"aria-label": tx(it.text)}); sel.append(el("option", {value: ""}, t("pick"))); s.categories.forEach(c => sel.append(el("option", {value: c.id}, tx(c.text)))); sel.onchange = () => { resp[it.id] = sel.value; }; card.append(el("div", {class: "row"}, el("span", {}, tx(it.text)), sel)); });
      card.append(checkBtn(() => resp)); extras();
    } else if (s.type === "match") {
      const resp = {}, rights = E.shuffled(s.right.map(x => x.id), l.id + s.id), rt = Object.fromEntries(s.right.map(x => [x.id, x.text]));
      s.left.forEach(it => { const sel = el("select", {"aria-label": tx(it.text)}); sel.append(el("option", {value: ""}, t("pick"))); rights.forEach(id => sel.append(el("option", {value: id}, tx(rt[id])))); sel.onchange = () => { resp[it.id] = sel.value; }; card.append(el("div", {class: "row"}, el("span", {}, tx(it.text)), sel)); });
      card.append(checkBtn(() => resp)); extras();
    } else { card.append(btn(t("next"), go, "primary")); }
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

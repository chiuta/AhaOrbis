"use strict";
// AhaOrbis PWA draft. Renders lessons with textContent only (no innerHTML). Math is shown as plain text (no KaTeX yet).
const T = {
  ro: {start: "Începe", next: "Continuă", check: "Verifică", ok: "Corect. ", no: "Încă nu. ", hint: "Indiciu", skip: "Pasul de tip „%s” nu e încă disponibil în ciornă.", done: "Lecție terminată", score: "Scor", back: "Lecții", foot: "Local, fără urmărire. Ciornă.", ans: "Răspunsul tău"},
  en: {start: "Start", next: "Continue", check: "Check", ok: "Correct. ", no: "Not yet. ", hint: "Hint", skip: "Step type “%s” is not available in the draft yet.", done: "Lesson finished", score: "Score", back: "Lessons", foot: "Local, no tracking. Draft.", ans: "Your answer"}
};
let lang = (navigator.language || "ro").startsWith("en") ? "en" : "ro", lessons = [];
const $ = s => document.querySelector(s), main = $("#main");
const t = k => T[lang][k];
const plain = s => String(s ?? "").replace(/\$\$?/g, "").replace(/\\cdot/g, "·").replace(/\\dfrac|\\frac/g, "").replace(/\\[a-zA-Z]+/g, "").replace(/[{}]/g, "");
function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k === "class" ? e.className = v : e.setAttribute(k, v);
  for (const c of kids) e.append(c);
  return e;
}
function paras(text) { const f = document.createDocumentFragment(); String(text || "").split(/\n\s*\n/).forEach(p => f.append(el("p", {}, plain(p.replace(/\*\*/g, ""))))); return f; }
function clear() { main.replaceChildren(); main.focus(); }
function list() {
  clear(); main.append(el("h2", {}, t("back")));
  lessons.forEach(l => { const b = el("button", {class: "primary", type: "button"}, `${l.title} (${l.grade ?? ""})`); b.onclick = () => run(l); main.append(el("div", {class: "card"}, b)); });
  $("#foot").textContent = t("foot");
}
function norm(v) { return String(v).trim().replace(",", ".").replace(/\s+/g, ""); }
function run(l) {
  let i = 0, score = 0, graded = 0;
  const step = () => {
    clear();
    if (i >= l.steps.length) { main.append(el("div", {class: "card"}, el("h2", {}, t("done")), el("p", {}, `${t("score")}: ${score}/${graded}`))); const b = el("button", {type: "button"}, t("back")); b.onclick = list; main.append(b); return; }
    const s = l.steps[i], card = el("div", {class: "card"}), fb = el("p", {role: "status"});
    main.append(el("progress", {max: l.steps.length, value: i, "aria-label": "progress"}), card);
    card.append(paras(s.prompt));
    const next = () => { i++; step(); };
    const done = (ok, msg) => { fb.className = ok ? "ok" : "bad"; fb.textContent = (ok ? t("ok") : t("no")) + plain(msg || ""); if (ok) { graded++; score++; const b = el("button", {class: "primary", type: "button"}, t("next")); b.onclick = next; card.append(b); b.focus(); } };
    let hint = 0;
    const hintBtn = () => { if (!s.hints || !s.hints.length) return; const h = el("button", {type: "button"}, t("hint")), hp = el("p", {}); h.onclick = () => { hp.textContent = plain(s.hints[Math.min(hint++, s.hints.length - 1)]); }; card.append(h, hp); };
    if (s.type === "explain") { const b = el("button", {class: "primary", type: "button"}, t("next")); b.onclick = next; card.append(b); }
    else if (s.type === "numeric") {
      const inp = el("input", {type: "text", inputmode: "decimal", "aria-label": t("ans")}), b = el("button", {class: "primary", type: "button"}, t("check"));
      b.onclick = () => {
        const v = norm(inp.value), want = s.answer && s.answer.value;
        if (v !== "" && Number(v) === Number(want)) return done(true, s.on_correct);
        graded++; const w = (s.on_wrong || []).find(x => Number(x.match) === Number(v)); done(false, w ? w.feedback : "");
      };
      card.append(inp, b); hintBtn();
    } else if (s.type === "choice") {
      const good = new Set((s.answer && s.answer.correct) || []), picked = new Set(), multi = good.size > 1;
      (s.options || []).forEach(o => { const b = el("button", {class: "opt", type: "button", "aria-pressed": "false"}, plain(o.text)); b.onclick = () => { if (!multi) picked.clear(); multi ? (picked.has(o.id) ? picked.delete(o.id) : picked.add(o.id)) : picked.add(o.id); card.querySelectorAll(".opt").forEach((x, k) => x.setAttribute("aria-pressed", picked.has(s.options[k].id))); }; card.append(b); });
      const b = el("button", {class: "primary", type: "button"}, t("check"));
      b.onclick = () => {
        const ok = picked.size === good.size && [...picked].every(x => good.has(x));
        if (ok) return done(true, s.on_correct);
        graded++; const o = (s.options || []).find(x => picked.has(x.id) && x.feedback); done(false, o ? o.feedback : "");
      };
      card.append(b); hintBtn();
    } else { card.append(el("p", {}, t("skip").replace("%s", s.type))); const b = el("button", {type: "button"}, t("next")); b.onclick = next; card.append(b); }
    card.append(fb);
  };
  step();
}
$("#lang").onclick = () => { lang = lang === "ro" ? "en" : "ro"; document.documentElement.lang = lang; list(); };
fetch("lessons.json").then(r => r.json()).then(d => { lessons = d; document.documentElement.lang = lang; list(); });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

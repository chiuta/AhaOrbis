"use strict";
// Accessibility panel: text size, high contrast, reduced motion, readable text, underlined links, read aloud. Local only.
(function () {
  const root = document.documentElement, KEY = "ahaorbis.a11y", ro = (root.lang || "ro").startsWith("ro");
  const S = ro ? {t: "Accesibilitate", sz: "Mărime text", hc: "Contrast ridicat", rm: "Fără mișcare", rd: "Text ușor de citit", ul: "Linkuri subliniate", rs: "Resetează", ra: "Citește cu voce tare", st: "Oprește citirea", cl: "Închide", sel: "Se citește selecția sau pagina"}
    : {t: "Accessibility", sz: "Text size", hc: "High contrast", rm: "Reduce motion", rd: "Readable text", ul: "Underline links", rs: "Reset", ra: "Read aloud", st: "Stop reading", cl: "Close", sel: "Reads the selection, or the page"};
  let st = {fs: 100, hc: 0, rm: 0, rd: 0, ul: 0};
  try { const j = JSON.parse(localStorage.getItem(KEY) || "{}"); for (const k in st) if (typeof j[k] === "number") st[k] = j[k]; } catch (_) {}
  const e = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt) n.textContent = txt; return n; };
  function apply() {
    root.style.fontSize = st.fs === 100 ? "" : st.fs + "%";
    ["hc", "rm", "rd", "ul"].forEach(k => root.classList.toggle("a11y-" + k, !!st[k]));
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {}
    sync();
  }
  const open = e("button", "a11y-btn", "♿"); open.type = "button"; open.title = S.t; open.setAttribute("aria-label", S.t); open.setAttribute("aria-expanded", "false");
  const panel = e("section", "a11y-panel"); panel.hidden = true; panel.setAttribute("aria-label", S.t);
  const head = e("div", "a11y-h"), h = e("strong", "", S.t), x = e("button", "a11y-x", "✕"); x.type = "button"; x.setAttribute("aria-label", S.cl); head.append(h, x);
  const row = e("div", "a11y-row"), lab = e("span", "", S.sz), dn = e("button", "a11y-s", "A−"), pc = e("span", "a11y-pc"), up = e("button", "a11y-s", "A+");
  dn.type = up.type = "button"; dn.setAttribute("aria-label", S.sz + " −"); up.setAttribute("aria-label", S.sz + " +");
  dn.onclick = () => { st.fs = Math.max(80, st.fs - 10); apply(); }; up.onclick = () => { st.fs = Math.min(160, st.fs + 10); apply(); };
  row.append(lab, dn, pc, up);
  const tg = {};
  const mkT = (k, label) => { const b = e("button", "a11y-t", label); b.type = "button"; b.setAttribute("aria-pressed", "false"); b.onclick = () => { st[k] = st[k] ? 0 : 1; apply(); }; tg[k] = b; return b; };
  const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const rd = e("button", "a11y-t", "\u{1F50A} " + S.ra); rd.type = "button"; rd.title = S.sel;
  let speaking = false;
  rd.onclick = () => {
    if (speaking) { speechSynthesis.cancel(); speaking = false; rd.textContent = "\u{1F50A} " + S.ra; return; }
    const sel = String(getSelection ? getSelection() : "").trim(), m = document.querySelector("main") || document.body;
    const u = new SpeechSynthesisUtterance((sel || m.innerText).slice(0, 12000)); u.lang = ro ? "ro-RO" : "en-US";
    u.onend = u.onerror = () => { speaking = false; rd.textContent = "\u{1F50A} " + S.ra; };
    speechSynthesis.cancel(); speechSynthesis.speak(u); speaking = true; rd.textContent = "⏹ " + S.st;
  };
  const rs = e("button", "a11y-t a11y-rs", S.rs); rs.type = "button"; rs.onclick = () => { st = {fs: 100, hc: 0, rm: 0, rd: 0, ul: 0}; apply(); };
  panel.append(head, row, mkT("hc", S.hc), mkT("rm", S.rm), mkT("rd", S.rd), mkT("ul", S.ul));
  if (canSpeak) panel.append(rd);
  panel.append(rs);
  function sync() { pc.textContent = st.fs + "%"; for (const k in tg) tg[k].setAttribute("aria-pressed", st[k] ? "true" : "false"); }
  function place() {
    if (!panel.classList.contains("a11y-panel-top") || panel.hidden) return;
    const r = open.getBoundingClientRect(), w = panel.offsetWidth, vw = document.documentElement.clientWidth;
    panel.style.top = Math.round(r.bottom + 8) + "px"; panel.style.right = "auto";
    panel.style.left = Math.round(Math.max(8, Math.min(r.left + r.width / 2 - w / 2, vw - w - 8))) + "px";
  }
  addEventListener("resize", place);
  const setOpen = o => { panel.hidden = !o; place(); open.setAttribute("aria-expanded", String(o)); if (o) dn.focus(); else open.focus(); };
  open.onclick = () => setOpen(panel.hidden); x.onclick = () => setOpen(false);
  panel.addEventListener("keydown", ev => { if (ev.key === "Escape") setOpen(false); });
  const host = document.querySelector("header .tools, header .bar");
  if (host) { open.classList.add("a11y-top"); panel.classList.add("a11y-panel-top"); host.prepend(open); document.body.append(panel); } else document.body.append(open, panel);
  apply();
})();

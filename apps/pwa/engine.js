"use strict";
// AhaOrbis lesson engine (draft): pure functions, no DOM. Used by app.js and by the node self-test (apps/pwa/test-engine.mjs).
(function (root) {
  const SUB = {}, SUP = {};
  "0123456789+-=()aeoxhklmnpst".split("").forEach((c, i) => SUB[c] = "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜ"[i]);
  "0123456789+-=()ni".split("").forEach((c, i) => SUP[c] = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱ"[i]);
  const GREEK = {alpha: "α", beta: "β", gamma: "γ", delta: "δ", theta: "θ", mu: "μ", sigma: "σ", omega: "ω", Delta: "Δ", Omega: "Ω", varphi: "φ", phi: "φ", epsilon: "ε", varepsilon: "ε", rho: "ρ", tau: "τ", ne: "≠", neq: "≠", leq: "≤", geq: "≥", approx: "≈", circ: "°", ldots: "…", dots: "…", cdots: "…", mid: "|", sum: "Σ", prod: "Π", int: "∫", forall: "∀", exists: "∃", cup: "∪", cap: "∩", subset: "⊂", emptyset: "∅", equiv: "≡", perp: "⊥", parallel: "∥", angle: "∠", triangle: "△", degree: "°", quad: " ", qquad: "  ", lt: "<", gt: ">", cdot: "·", times: "×", le: "≤", ge: "≥", pm: "±", pi: "π", infty: "∞", Rightarrow: "⇒", rightarrow: "→", to: "→", in: "∈", left: "", right: ""};
  const script = (g, tbl, mark) => [...g].every(c => c in tbl) ? [...g].map(c => tbl[c]).join("") : (g.length > 1 ? mark + "(" + g + ")" : mark + g);
  // Light LaTeX-to-text so formulas are readable without a math renderer.
  function tex(t) {
    t = String(t == null ? "" : t).replace(/\$\$?/g, "");
    for (let i = 0; i < 3; i++) t = t.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)");
    t = t.replace(/\\sqrt\{([^{}]*)\}/g, "√($1)").replace(/\\(?:text|mathrm|mathbf|operatorname)\{([^{}]*)\}/g, "$1").replace(/\\displaystyle/g, "");
    t = t.replace(/\\\\/g, " ").replace(/\\,/g, " ").replace(/\\%/g, "%");
    t = t.replace(/\\([A-Za-z]+)/g, (m, k) => k in GREEK ? GREEK[k] : k);
    t = t.replace(/_\{([^{}]*)\}|_([A-Za-z0-9])/g, (m, a, b) => script(a != null ? a : b, SUB, "_"));
    t = t.replace(/\^\{([^{}]*)\}|\^([A-Za-z0-9])/g, (m, a, b) => script(a != null ? a : b, SUP, "^"));
    return t.replace(/\\/g, "");
  }
  // ---- numbers ----
  function parseNum(s) {
    s = String(s).trim().replace(/\s+/g, "").replace(/,/g, ".").replace(/[−–]/g, "-");
    if (/^[+-]?\d+(\.\d+)?$/.test(s)) return Number(s);
    const m = s.match(/^([+-]?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    return m && Number(m[2]) !== 0 ? Number(m[1]) / Number(m[2]) : NaN;
  }
  const decimals = x => { const m = String(x).match(/\.(\d+)$/); return m ? m[1].length : 0; };
  function numEq(got, want) {
    if (!isFinite(got)) return false;
    const tol = decimals(want) ? 0.5 * Math.pow(10, -decimals(want)) + 1e-9 : 1e-9 * Math.max(1, Math.abs(want));
    return Math.abs(got - Number(want)) <= tol;
  }
  // ---- expressions: tiny parser (+ - * / ^, parentheses, sqrt, implicit multiplication) ----
  function tokenize(s) {
    const out = []; s = String(s).replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/,/g, ".");
    const re = /\d+(?:\.\d+)?|[A-Za-z]+|[-+*/^()]/g; let m, last = 0;
    while ((m = re.exec(s))) { if (m.index !== last) return null; last = re.lastIndex; out.push(m[0]); }
    return last === s.length ? out : null;
  }
  function parseExpr(s, vars) {
    const tk = tokenize(s); if (!tk) return null;
    const names = new Set(vars), tokens = [];
    for (let i = 0; i < tk.length; i++) {   // split letter runs into single-letter variables when they are all variables
      const t = tk[i];
      if (/^[A-Za-z]+$/.test(t) && t !== "sqrt" && !names.has(t) && [...t].every(c => names.has(c))) [...t].forEach(c => tokens.push(c)); else tokens.push(t);
    }
    const isVal = t => t != null && (/^\d/.test(t) || names.has(t) || t === ")");
    const toks = [];
    tokens.forEach((t, i) => { const p = tokens[i - 1]; if (i && isVal(p) && (/^\d/.test(t) || names.has(t) || t === "(" || t === "sqrt")) toks.push("*"); toks.push(t); });
    let pos = 0;
    const peek = () => toks[pos], next = () => toks[pos++];
    function prim() {
      const t = next();
      if (t === undefined) throw 0;
      if (/^\d/.test(t)) return () => Number(t);
      if (t === "(") { const e = add(); if (next() !== ")") throw 0; return e; }
      if (t === "-") { const e = pow(); return v => -e(v); }
      if (t === "+") return pow();
      if (t === "sqrt") { const e = prim(); return v => Math.sqrt(e(v)); }
      if (names.has(t)) return v => v[t];
      throw 0;
    }
    function pow() { const b = prim(); if (peek() === "^") { next(); const e = pow(); return v => Math.pow(b(v), e(v)); } return b; }
    function mul() { let l = pow(); while (peek() === "*" || peek() === "/") { const op = next(), r = pow(), a = l; l = op === "*" ? v => a(v) * r(v) : v => a(v) / r(v); } return l; }
    function add() { let l = mul(); while (peek() === "+" || peek() === "-") { const op = next(), r = mul(), a = l; l = op === "+" ? v => a(v) + r(v) : v => a(v) - r(v); } return l; }
    try { const e = add(); return pos === toks.length ? e : null; } catch (_) { return null; }
  }
  function exprEq(got, want, vars) {
    const a = parseExpr(got, vars), b = parseExpr(want, vars); if (!a || !b) return false;
    const pts = [[2, 3, 5, 7], [3, 5, 2, 1.5], [-2, 1, 4, 6], [5, 7, 3, 2], [1.5, 2.5, 3.5, 4.5]];
    return pts.every(p => { const v = {}; vars.forEach((n, i) => v[n] = p[i % p.length] + Math.floor(i / p.length)); const x = a(v), y = b(v); return isFinite(x) && isFinite(y) ? Math.abs(x - y) <= 1e-7 * Math.max(1, Math.abs(y)) : false; });
  }
  // Text normalisation (spec 04 §4.4): trim, collapse spaces, NFC, case folding, optional diacritics folding; cedilla = comma-below.
  function norm(x, o) {
    o = o || {}; let v = String(x == null ? "" : x).normalize("NFC").replace(/ş/g, "ș").replace(/Ş/g, "Ș").replace(/ţ/g, "ț").replace(/Ţ/g, "Ț").replace(/\s+/g, " ").trim();
    if (o.case !== "strict") v = v.toLowerCase();
    if (o.diacritics === "ignore") v = v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[șț]/g, c => c === "ș" ? "s" : "t");
    return v;
  }
  const near = (g, w, tol) => isFinite(g) && Math.abs(g - w) <= (tol || 0) + 1e-9;
  function checkWidget(step, resp) {
    const a = step.answer || {};
    if (step.type === "plot" && a.kind === "points") {
      const want = a.value || [], tol = (step.props && step.props.tolerance) || 0, got = resp || [];
      return {ok: got.length === want.length && want.every(w => got.some(g => near(g[0], w[0], tol) && near(g[1], w[1], tol)))};
    }
    if (step.type === "plot" && a.kind === "function") {
      const v = a.value || {}, tol = (step.props && step.props.tolerance) || 0, g = resp || {};
      return {ok: near(g.m, v.m, tol) && near(g.b, v.b, tol)};
    }
    return {ok: near(Number(resp), a.value, a.tolerance)};
  }
  // ---- step checking. Every checker returns {ok, feedback?} ----
  const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));
  function check(step, resp) {
    const ans = step.answer || {};
    switch (step.type) {
      case "numeric": {
        const g = parseNum(resp);
        if (numEq(g, ans.value)) return {ok: true};
        const w = (step.on_wrong || []).find(x => numEq(g, x.match));
        return {ok: false, feedback: w ? w.feedback : ""};
      }
      case "expression": {
        if (exprEq(resp, String(ans.value), ans.variables || [])) return {ok: true};
        const w = (step.on_wrong || []).find(x => exprEq(resp, String(x.match), ans.variables || []));
        return {ok: false, feedback: w ? w.feedback : ""};
      }
      case "choice": {
        const sel = resp || [];
        if (sameSet(sel, ans.correct || [])) return {ok: true};
        const o = (step.options || []).find(x => sel.includes(x.id) && !(ans.correct || []).includes(x.id) && x.feedback);
        return {ok: false, feedback: o ? o.feedback : ""};
      }
      case "reorder": return {ok: JSON.stringify(resp) === JSON.stringify(ans.order)};
      case "categorize": return {ok: Object.keys(ans.assign || {}).every(k => resp && resp[k] === ans.assign[k])};
      case "match": return {ok: (ans.pairs || []).every(p => resp && resp[p.left] === p.right)};
      case "fill": {
        const r = resp || {};
        const bad = (ans.blanks || []).filter(b => b.numeric ? !numEq(parseNum(r[b.id]), Number((b.accept || [])[0]), b.tolerance) : !(b.accept || []).some(x => norm(x, {case: "ignore", diacritics: "ignore"}) === norm(r[b.id], {case: "ignore", diacritics: "ignore"})));
        return {ok: !bad.length};
      }
      case "text": return {ok: (ans.accept || []).some(x => norm(x, ans) === norm(resp, ans))};
      case "select-text": return {ok: sameSet(resp || [], ans.select || [])};
      case "hotspot": return {ok: sameSet(resp || [], ans.regions || [])};
      case "manipulate": case "plot": return "answer" in step ? checkWidget(step, resp) : {ok: true};
      default: return {ok: true};
    }
  }
  // The correct response of a step (used by the self-test).
  function solve(step) {
    const ans = step.answer || {};
    switch (step.type) {
      case "numeric": return String(ans.value);
      case "expression": return String(ans.value);
      case "choice": return ans.correct;
      case "reorder": return ans.order;
      case "categorize": return ans.assign;
      case "match": { const m = {}; (ans.pairs || []).forEach(p => m[p.left] = p.right); return m; }
      case "fill": { const m = {}; (ans.blanks || []).forEach(b => m[b.id] = b.accept[0]); return m; }
      case "text": return (ans.accept || [""])[0];
      case "select-text": return ans.select;
      case "hotspot": return ans.regions;
      case "manipulate": return "answer" in step ? ans.value : null;
      case "plot": return ans.kind === "points" || ans.kind === "function" ? ans.value : null;
      default: return null;
    }
  }
  // Deterministic shuffle (so a reorder step is never shown already solved).
  function shuffled(ids, seed) {
    let h = 2166136261; for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    const a = ids.slice(); for (let i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  // Split text into plain / bold / inline-math / display-math segments (no HTML is ever produced).
  function segments(text) {
    const out = [], re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$|\*\*([^*]+?)\*\*/g; let i = 0, m; text = String(text == null ? "" : text);
    while ((m = re.exec(text))) {
      if (m.index > i) out.push({k: "t", v: text.slice(i, m.index)});
      out.push(m[1] != null ? {k: "M", v: m[1].trim()} : m[2] != null ? {k: "m", v: m[2].trim()} : {k: "b", v: m[3]});
      i = re.lastIndex;
    }
    if (i < text.length) out.push({k: "t", v: text.slice(i)});
    return out;
  }
  // Review deck (Leitner boxes). A card is {box, due}; intervals in days per box.
  const DAY = 864e5, GAP = [0, 1, 3, 7, 21, 60];
  const reviewNew = now => ({box: 0, due: now});
  function reviewGrade(card, ok, now) {
    if (!ok) return {box: 0, due: now + 10 * 60e3};
    const box = Math.min((card ? card.box : 0) + 1, GAP.length - 1);
    return {box, due: now + GAP[box] * DAY};
  }
  const reviewDue = (cards, now) => Object.keys(cards).filter(k => cards[k].due <= now).sort((a, b) => cards[a].due - cards[b].due);
  // Progress rules (local only): days with xp, streak, level, stars, badges.
  const dayKey = ts => { const d = new Date(ts); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const dayAt = (now, back) => { const d = new Date(now); return dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - back, 12).getTime()); };
  function streak(days, now) { let k = days[dayAt(now, 0)] ? 0 : 1, n = 0; while (days[dayAt(now, k)]) { n++; k++; } return n; }
  function level(xp) { const lv = Math.floor(Math.sqrt(Math.max(0, xp) / 40)) + 1, base = 40 * (lv - 1) * (lv - 1), next = 40 * lv * lv; return {lv, into: xp - base, span: next - base}; }
  const stars = (sc, tot) => !tot ? 0 : sc >= tot ? 3 : sc / tot >= .7 ? 2 : sc / tot >= .4 ? 1 : 0;
  const lessonXp = (sc, tot) => sc * 10 + Math.max(0, tot - sc) * 4 + 20;
  const BADGES = [["first", s => s.lessons >= 1], ["five", s => s.lessons >= 5], ["twenty", s => s.lessons >= 20], ["s3", s => s.streak >= 3], ["s7", s => s.streak >= 7], ["s30", s => s.streak >= 30], ["xp500", s => s.xp >= 500], ["xp2000", s => s.xp >= 2000], ["ace", s => s.aces >= 1], ["ace10", s => s.aces >= 10], ["rev", s => s.reviews >= 10]];
  const badges = st => BADGES.filter(b => b[1](st)).map(b => b[0]);
  const BADGE_IDS = BADGES.map(b => b[0]);
  // Family challenge codes (no server): a challenge code and per-person result codes, plain base64url JSON with strict checks.
  const b64e = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const b64d = t => JSON.parse(decodeURIComponent(escape(atob(String(t).replace(/-/g, "+").replace(/_/g, "/")))));
  const isDay = x => typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x);
  const famEnc = (tag, o) => "AHA-" + tag + "." + b64e(o);
  function famDec(tag, str) {
    try {
      const m = /^AHA-([CR])\.([A-Za-z0-9_-]{4,600})$/.exec(String(str).trim()); if (!m || m[1] !== tag) return null; const o = b64d(m[2]);
      if (tag === "C") return typeof o.n === "string" && o.n.length <= 30 && Number.isInteger(o.g) && o.g >= 10 && o.g <= 100000 && isDay(o.s) ? {n: o.n, g: o.g, s: o.s} : null;
      return typeof o.n === "string" && o.n.length >= 1 && o.n.length <= 20 && Number.isInteger(o.x) && o.x >= 0 && o.x <= 100000 && isDay(o.s) ? {n: o.n, x: o.x, s: o.s} : null;
    } catch (_) { return null; }
  }
  // xp earned in the 7 days starting at day key s
  function weekXp(days, s) { let t = 0; const [y, m, d] = s.split("-").map(Number); for (let k = 0; k < 7; k++) t += days[dayKey(new Date(y, m - 1, d + k, 12).getTime())] || 0; return t; }
  root.AhaEngine = {famEnc, famDec, weekXp, dayKey, dayAt, streak, level, stars, lessonXp, badges, BADGE_IDS, norm, tex, parseNum, numEq, exprEq, check, solve, shuffled, segments, reviewNew, reviewGrade, reviewDue};
  if (typeof module !== "undefined") module.exports = root.AhaEngine;
})(typeof self !== "undefined" ? self : globalThis);

"use strict";
// Sandboxed runner for "code" steps (JavaScript only). Runs in a Worker: no DOM, no network, killed on timeout by the page.
self.onmessage = e => {
  const {src, tests} = e.data, out = [];
  try {
    self.fetch = self.XMLHttpRequest = self.WebSocket = self.importScripts = undefined;
    const f = new Function(src + "\n;return typeof solve==='function'?solve:null;")();
    if (!f) { self.postMessage({err: "solve"}); return; }
    for (const t of tests) { let got; try { got = String(f(t.input)).trim(); } catch (x) { got = "!" + (x && x.message || x); } out.push({got, ok: got === String(t.expected).trim()}); }
    self.postMessage({out});
  } catch (x) { self.postMessage({err: String(x && x.message || x)}); }
};

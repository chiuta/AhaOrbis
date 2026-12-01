// Offline-first: precache the shell and every lesson file, then serve from cache. No network beacons.
const V = "ahaorbis-draft-20";
const KX = ["vendor/katex/katex.min.css", "vendor/katex/katex.min.js", ...["AMS-Regular", "Caligraphic-Bold", "Caligraphic-Regular", "Fraktur-Bold", "Fraktur-Regular", "Main-Bold", "Main-BoldItalic", "Main-Italic", "Main-Regular", "Math-BoldItalic", "Math-Italic", "SansSerif-Bold", "SansSerif-Italic", "SansSerif-Regular", "Script-Regular", "Size1-Regular", "Size2-Regular", "Size3-Regular", "Size4-Regular", "Typewriter-Regular"].map(n => `vendor/katex/fonts/KaTeX_${n}.woff2`)];
const SHELL = [...KX, ...["bricolage-latin", "bricolage-latin-ext", "literata-latin", "literata-latin-ext"].map(f => `fonts/${f}.woff2`), "./", "index.html", "app.js", "extras.js", "coderun.js", "engine.js", "theme.js", "a11y.js", "a11y.css", "style.css", "manifest.webmanifest", "icon.svg", "icon.png", "data/index.json"];
self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(V); await c.addAll(SHELL);
  const idx = await (await c.match("data/index.json")).json();
  await c.addAll(idx.assets || []);
  await c.addAll([...new Set(idx.lessons.map(l => l.d))].map(d => `data/${d}.json`));
  await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

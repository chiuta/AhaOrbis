// Offline-first: precache the shell and every lesson file, then serve from cache. No network beacons.
const V = "ahaorbis-draft-3";
const SHELL = ["./", "index.html", "app.js", "engine.js", "theme.js", "style.css", "manifest.webmanifest", "icon.svg", "icon.png", "data/index.json"];
self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(V); await c.addAll(SHELL);
  const idx = await (await c.match("data/index.json")).json();
  await c.addAll([...new Set(idx.lessons.map(l => l.d))].map(d => `data/${d}.json`));
  await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

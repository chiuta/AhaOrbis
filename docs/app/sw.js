// Offline-first draft: precache the shell and lessons, serve from cache, no network beacons.
const V = "ahaorbis-draft-1";
const FILES = ["./", "index.html", "app.js", "style.css", "lessons.json", "manifest.webmanifest", "icon.svg", "icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

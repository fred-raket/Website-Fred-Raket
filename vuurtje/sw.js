// houdt de startpagina in de bril, zodat ze ook zonder internet opengaat
const N = "vuurtje-1";
self.addEventListener("install", e => e.waitUntil(caches.open(N).then(c => c.add("./")).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(N).then(c => c.put("./", k)); } return r; }).catch(() => caches.match("./", { cacheName: N })));
});

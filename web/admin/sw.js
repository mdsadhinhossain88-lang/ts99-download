// Network first, so a new release shows up on the next open; the cache is only for offline use.
const CACHE = "ts99-admin-543218a76547";
const FILES = ["./", "index.html", "app.css", "app.js", "games.js", "covers.js", "kit.js", "preview.html", "icon.svg", "icon-192.png", "manifest.webmanifest", "update.js", "core/config.js", "core/ts99-data.js"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("ts99-admin-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin || new URL(req.url).pathname.endsWith("/version.json")) return;
  e.respondWith(fetch(req, { cache: "no-cache" }).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true })));
});

// release 1c284c5879ff

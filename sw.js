const CACHE = "miro-2027-v4-1-r2";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.v41.css",
  "./app.v41.js",
  "./metrics.json",
  "./manifest.json",
  "./favicon.ico",
  "./assets/favicon-16-v33.png",
  "./assets/favicon-32-v33.png",
  "./assets/favicon-48-v33.png",
  "./assets/apple-touch-icon-v33.png",
  "./assets/icon-192-v33.png",
  "./assets/icon-512-v33.png",
  "./assets/icon-512-maskable-v33.png",
  "./assets/avatar.webp",
  "./assets/results-v32.webp"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(ASSETS.map(url => cache.add(new Request(url, {cache: "reload"})))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  // Insights live: sempre rete prima, cache solo come fallback offline.
  if (req.url.indexOf("metrics.json") !== -1) {
    event.respondWith(
      fetch(req, {cache: "no-store"})
        .then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then(cache => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, {ignoreSearch: true}).then(cached => cached || caches.match("./metrics.json", {ignoreSearch: true})))
    );
    return;
  }

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req, {cache: "no-store"})
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(req, {ignoreSearch: true}).then(cached => {
      if (cached) return cached;
      return fetch(req, {cache: "reload"}).then(res => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});

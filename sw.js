/* Progression Foot — service worker.
   Cache-first pour les fichiers locaux uniquement. Sur GitHub Pages (https)
   l'app reste disponible hors ligne après une première visite.
   Sur file:// l'enregistrement est ignoré (voir app.js) : l'app marche
   sans service worker, simplement sans mode hors ligne. */
const CACHE = "progression-foot-v1";
const ASSETS = ["./", "./index.html", "./styles.css", "./app.js", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Ne gère que les requêtes same-origin en GET : YouTube, CDN pdf.js et
  // Google Agenda restent hors du cache.
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then(
      (hit) =>
        hit ||
        fetch(e.request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
          }
          return res;
        })
    )
  );
});

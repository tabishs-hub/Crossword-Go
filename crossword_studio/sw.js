const CACHE_NAME = "crossword-go-shell-v13";
const CORE_ASSETS = [
  "./", "./index.html", "./play.html", "./daily.html", "./profile.html",
  "./roster.html", "./ai.html", "./settings.html", "./styles.css",
  "./premium.css", "./themes.css", "./premium.js", "./app.js",
  "./phaseBC.css", "./phaseBC.js", "./supabase-config.js",
  "./manifest.webmanifest", "./icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;

  const isNavigation = req.mode === "navigate";
  const isAppCode = /\.(?:js|css)$/i.test(url.pathname);

  // Always prefer the deployed version of pages and app code.
  // Fall back to the last cached copy only when the network is unavailable.
  if (isNavigation || isAppCode) {
    event.respondWith(
      fetch(req)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(req);
          if (cached) return cached;
          if (isNavigation) {
            const shell = await caches.match("./index.html");
            if (shell) return shell;
          }
          return new Response("Offline and no cached copy is available.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
        })
    );
    return;
  }

  // Other static assets remain cache-first for fast repeat visits.
  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
      }
      return response;
    }))
  );
});

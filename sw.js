const CACHE_NAME = "biboly-v1";

const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/assets/style.css",
  "/assets/app.js",
  "/data/books.json",
  "/manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener("fetch", event => {

  const url = new URL(event.request.url);

  // Gestion spéciale des JSON de la Bible
if (url.pathname.includes("/data/")) {

    event.respondWith(
      caches.open(CACHE_NAME).then(async cache => {

        const cached = await cache.match(event.request);

        if (cached) {
          return cached;
        }

        const response = await fetch(event.request);

        cache.put(
          event.request,
          response.clone()
        );

        return response;

      })
    );

    return;
  }

  // Tous les autres fichiers
  event.respondWith(
    caches.match(event.request)
      .then(response =>
        response || fetch(event.request)
      )
  );

});

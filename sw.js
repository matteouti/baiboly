// sw.js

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
  event.respondWith(
    caches.match(event.request)
      .then(response =>
        response || fetch(event.request)
      )
  );
});
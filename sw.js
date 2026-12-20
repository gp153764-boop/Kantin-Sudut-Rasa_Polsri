const CACHE_NAME = "sudut-rasa-shell-v1";
const SHELL_FILES = [
  "./",
  "./index.html",
  "./index.css",
  "./elemen.css",
  "./elemen.js",
  "./animasi.js",
  "./tiket.css",
  "./tiket.js",
  "./tema.css",
  "./firebase-config.js",
  "./kantin.png",
  "./manifest.webmanifest"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL_FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if(event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request).then(cached => cached || caches.match("./index.html"))
    )
  );
});

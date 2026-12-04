// Gerado no build. Versão a336344dada4
const PREFIX = "figurinha-";
const CACHE = PREFIX + "a336344dada4";
const ASSETS = ["./","./assets/index-BCWB8maD.js","./assets/__vite-browser-external-DkLv4XzH.js","./assets/mediabunny-aac-encoder-BRlPharY.js","./assets/src-DLZ8i8Xg.js","./assets/index-DvXsgnOV.css","./assets/poppins-latin-400-normal-BOb3E3N0.woff","./assets/poppins-latin-400-normal-cpxAROuN.woff2","./assets/poppins-latin-600-normal-BJdTmd5m.woff","./assets/poppins-latin-600-normal-zEkxB9Mr.woff2","./assets/poppins-latin-800-normal-Bd8-pIP1.woff2","./assets/poppins-latin-800-normal-YoItoZZV.woff","./assets/titan-one-latin-400-normal-DwVbh4mi.woff2","./assets/titan-one-latin-400-normal-VZVzRR2h.woff","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/apple-touch-icon.png"];
// Só cuida dos próprios arquivos (outros apps moram no mesmo endereço).
const SCOPE = new URL(self.registration.scope).pathname;
const OWN = new Set(ASSETS.map((a) => new URL(a, self.registration.scope).pathname));

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const isPage = url.pathname === SCOPE || url.pathname === SCOPE + "index.html";
  if (!isPage && !OWN.has(url.pathname)) return;
  event.respondWith(
    caches.open(CACHE)
      .then((cache) => cache.match(isPage ? "./" : request, { ignoreSearch: true, ignoreVary: true }))
      .then((hit) => hit || fetch(request)),
  );
});

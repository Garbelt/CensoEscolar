/* Censo Escolar · caché de aplicación para GitHub Pages */
const CACHE_PREFIX = "censo-escolar-pwa-";
const CACHE_VERSION = "2026-27-v07";
const APP_CACHE = CACHE_PREFIX + CACHE_VERSION;
const SCOPE_URL = new URL(self.registration.scope);
const PRECACHE = [
  new URL("./", SCOPE_URL).href,
  new URL("./index.html", SCOPE_URL).href,
  new URL("./manifest.webmanifest", SCOPE_URL).href,
  new URL("./icon-192.png", SCOPE_URL).href,
  new URL("./icon-512.png", SCOPE_URL).href,
  new URL("./catalogos/discapacidad.js", SCOPE_URL).href,
  new URL("./catalogos/escuelas.js", SCOPE_URL).href,
  new URL("./catalogos/sexo.js", SCOPE_URL).href,
  new URL("./catalogos/últimos cursos aprobados.js", SCOPE_URL).href,
  new URL("./catalogos/grados y años.js", SCOPE_URL).href,
  new URL("./datos/base_referencia2026-27.json", SCOPE_URL).href,
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth-compat.js",
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-database-compat.js"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(APP_CACHE);
    await Promise.all(PRECACHE.map(async url => {
      try {
        const response = await fetch(url, {cache: "reload"});
        if (response.ok || response.type === "opaque") await cache.put(url, response);
      } catch (_) { /* El archivo puede no existir en esta publicación; no rompe la instalación. */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== APP_CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

function isFirebaseDataRequest(url) {
  return /firebaseio\.com|googleapis\.com\/identitytoolkit|securetoken\.googleapis\.com/i.test(url.hostname + url.pathname);
}
function isStaticAsset(request, url) {
  return request.destination === "script" || request.destination === "style" || request.destination === "font" || request.destination === "image" || /\.(?:js|css|json|png|svg|woff2?)$/i.test(url.pathname);
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (isFirebaseDataRequest(url)) return; // Nunca cachear datos personales ni autenticación.

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(APP_CACHE);
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) await cache.put(new URL("./index.html", SCOPE_URL).href, fresh.clone());
        return fresh;
      } catch (_) {
        return (await cache.match(request)) || (await cache.match(new URL("./index.html", SCOPE_URL).href)) || Response.error();
      }
    })());
    return;
  }

  if (!isStaticAsset(request, url)) return;
  event.respondWith((async () => {
    const cache = await caches.open(APP_CACHE);
    const cached = await cache.match(request);
    const refresh = fetch(request).then(response => {
      if (response && (response.ok || response.type === "opaque")) cache.put(request, response.clone());
      return response;
    }).catch(() => null);
    if (cached) { event.waitUntil(refresh); return cached; }
    const response = await refresh;
    return response || Response.error();
  })());
});

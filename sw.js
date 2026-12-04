const CACHE = 'tahil-v8';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './fonts/ruqaa-700.woff2', './fonts/ruqaa-latin-700.woff2', './fonts/tajawal-400.woff2', './fonts/tajawal-500.woff2', './fonts/tajawal-700.woff2', './fonts/tajawal-800.woff2', './fonts/tajawal-latin-400.woff2', './fonts/tajawal-latin-700.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});

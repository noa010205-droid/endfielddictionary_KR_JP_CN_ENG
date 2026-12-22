const VERSION = 'endfield-dictionary-2026.12.22.25';
const CORE = [
  './', './index.html', './manifest.webmanifest', './css/style.css', './css/overrides.css',
  './js/app.js', './js/i18n.js', './js/settings.js',
  './data/dictionary.json', './data/categories.json', './data/sources.json', './data/version.json'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('endfield-dictionary-') && key !== VERSION).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = (await cache.match(request)) || (await cache.match(request, {ignoreSearch: true}));
    if (request.destination === 'document' || /\/(data|js|css)\//.test(new URL(request.url).pathname)) {
      try { const fresh = await fetch(request, {cache: 'no-cache'}); if (fresh.ok) { await cache.put(request, fresh.clone()); return fresh; } } catch {}
    }
    if (cached) {
      if (request.destination === 'document' || request.url.includes('/data/')) {
        fetch(request).then(response => { if (response.ok) cache.put(request, response.clone()); }).catch(() => {});
      }
      return cached;
    }
    try {
      const response = await fetch(request);
      if (response.ok && request.url.includes('/data/')) await cache.put(request, response.clone());
      return response;
    } catch {
      return request.mode === 'navigate' ? (await cache.match('./index.html')) || Response.error() : Response.error();
    }
  })());
});

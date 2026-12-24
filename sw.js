// Offline support: keep the app's files in a cache and serve them when there is no connection.
const CACHE = 'english-v6';
const FILES = ['./', 'index.html', 'app.js', 'data.js', 'dialogs.js', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// network first, so updates arrive when online; cache when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('googleapis.com/v1beta')) return;   // AI calls never come from the cache
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

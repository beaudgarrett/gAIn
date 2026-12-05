// Offline support: precache the whole app shell, serve cache-first, refresh in the background.
const VERSION = 'cortex-v1';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'img/pieces.svg',
  'fonts/source-serif-4-latin-wght-normal.woff2', 'fonts/source-serif-4-latin-wght-italic.woff2', 'fonts/inter-latin-wght-normal.woff2',
  'js/app.js', 'js/store.js', 'js/session.js', 'js/views.js',
  'js/lib/util.js', 'js/lib/charts.js', 'js/lib/chess.js', 'js/lib/crossword.js', 'js/lib/difficulty.js', 'js/lib/mathgen.js', 'js/lib/reasoning.js', 'js/lib/srs.js', 'js/lib/stats.js', 'js/lib/sudoku.js',
  'js/ex/sudoku.js', 'js/ex/crossword.js', 'js/ex/math.js', 'js/ex/chess.js', 'js/ex/recall.js', 'js/ex/thinking.js',
  'js/data/words.js', 'js/data/knowledge.js', 'js/data/thinking.js', 'js/data/puzzles.js'];

self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async (cache) => {
    const hit = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then((res) => { if (res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => hit);
    return hit || fresh;
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((cs) => (cs[0] ? cs[0].focus() : self.clients.openWindow('./'))));
});

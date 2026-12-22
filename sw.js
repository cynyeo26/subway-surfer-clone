// Offline support. Bump VERSION whenever a file in ASSETS other than index.html changes.
const VERSION = 'runaway-bun-v1';
const ASSETS = [
  '/', '/manifest.webmanifest',
  '/fonts/pixelify-sans.woff2', '/fonts/jersey-15.woff2', '/fonts/abril-fatface.woff2', '/fonts/figtree.woff2',
  '/icons/icon-192.png', '/icons/favicon-48.png', '/icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('runaway-bun-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// The page: newest copy first so offer changes arrive, the saved copy if offline or slower than 3 seconds.
async function page(event) {
  const cache = await caches.open(VERSION);
  const saved = await cache.match('/');
  const fresh = fetch(event.request).then(async res => {
    if (res.ok && !res.redirected) await cache.put('/', res.clone());
    return res;
  });
  event.waitUntil(fresh.catch(() => {}));
  if (!saved) return fresh;
  const wait = new Promise(done => setTimeout(done, 3000, saved));
  return Promise.race([fresh.then(res => (res.ok ? res : saved)).catch(() => saved), wait]);
}

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin) return;
  if (event.request.mode === 'navigate') {
    if (url.pathname === '/' || url.pathname === '/index.html') event.respondWith(page(event));
    return;
  }
  if (ASSETS.includes(url.pathname)) event.respondWith(caches.match(event.request, { ignoreSearch: true }).then(hit => hit || fetch(event.request)));
});

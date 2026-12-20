// Keeps the Game Box working with no internet once it has been opened.
// The page: shows the saved copy straight away and quietly fetches a newer one for next time when online.
// The recorded voice file: fetched once and kept.
const CACHE = 'gamebox-v2', VOICE = ['voice-1.json', 'voice-1.bin'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'index.html']).then(() => c.addAll(VOICE).catch(() => {}))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  const keepForever = /voice-\d+\.(json|bin)$/.test(new URL(e.request.url).pathname);
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request, { ignoreSearch: true });
    if (hit && keepForever) return hit;
    const fresh = fetch(e.request).then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => null);
    e.waitUntil(fresh);
    return hit || (await fresh) || (keepForever ? Response.error() : (await cache.match('./')) || Response.error());
  })());
});

const CACHE = 'nadim-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    event.respondWith((async () => {
        try {
            const res = await fetch(req);
            if (res && res.ok && new URL(req.url).origin === location.origin) {
                const cache = await caches.open(CACHE);
                cache.put(req, res.clone());
            }
            return res;
        } catch (err) {
            const cached = await caches.match(req);
            return cached || Response.error();
        }
    })());
});

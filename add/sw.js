// The page behind a Home Screen icon: shown from the phone at once, refreshed in the background.
const page = new URL('./', self.location).href;
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open('add').then(c => c.add(page))); });
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(caches.open('add').then(async c => {
    const old = await c.match(page), fresh = fetch(page, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(page, r.clone()); return r; });
    if (!old) return fresh;
    e.waitUntil(fresh.catch(() => {})); return old;
  }));
});

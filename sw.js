// Only in the Android app (android/): its browser keeps too little by itself, the program came down again, 46 MB, at every start.
// These addresses hold their version, a kept file is never out of date. A new version in worker.js needs a new name here: the old files go.
const KEPT = 'program-314.0.8';
addEventListener('install', () => skipWaiting());
addEventListener('activate', (e) => e.waitUntil(Promise.all([clients.claim(),
  caches.keys().then((names) => Promise.all(names.filter((n) => n !== KEPT).map((n) => caches.delete(n))))])));
addEventListener('fetch', (e) => {
  if (!e.request.url.startsWith('https://cdn.jsdelivr.net/')) return;
  e.respondWith((async () => {
    const box = await caches.open(KEPT), kept = await box.match(e.request.url);
    if (kept) return kept;
    const got = await fetch(e.request);
    if (got.ok) e.waitUntil(box.put(e.request.url, got.clone()).catch(() => {}));      // no room left: it works without
    return got;
  })());
});

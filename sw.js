// Offline support: the shell is stored on first visit; languages and audio are stored when first used.
const V = 'ibi-3aca879afe';
const SHELL = ['./', 'index.html', 'fonts/fonts.css', 'icons/icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ibi-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const save = async () => { const x = await fetch(r); if (x.ok && x.status === 200) { const c = await caches.open(V); c.put(r, x.clone()); } return x; };
  if (r.mode === 'navigate') { // page: network first, so updates arrive
    e.respondWith(save().catch(async () => (await caches.match(r, { ignoreSearch: true })) || caches.match('index.html')));
    return;
  }
  e.respondWith(caches.open(V).then(c => c.match(r)).then(x => x || save()));
});

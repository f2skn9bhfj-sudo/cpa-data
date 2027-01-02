// Mot juste hors ligne : tout le site est gardé sur l'appareil, version par version.
const V = '5337ba4481';
const CACHE = 'motjuste-' + V;
const FICHIERS = [
  './', 'style.css?v=5337ba4481', 'app.js?v=5337ba4481', 'data.json?v=5337ba4481', 'manifest.webmanifest',
  'fonts/besley.woff2', 'fonts/besley-italique.woff2', 'fonts/schibsted.woff2', 'fonts/phonetique.woff2',
  'icons/favicon.svg', 'icons/icone-192.png', 'icons/icone-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', e => {
  // « reload » : ne pas reprendre une ancienne copie gardée par le navigateur.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(l => Promise.all(l.filter(k => k.startsWith('motjuste-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('message', e => { if (e.data === 'maintenant') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  if (r.mode === 'navigate') {
    e.respondWith(caches.open(CACHE).then(c => c.match('./')).then(x => x || fetch(r)));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(r)).then(x => x || fetch(r)));
});

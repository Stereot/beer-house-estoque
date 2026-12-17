// rede primeiro (pega sempre a versão nova); sem internet, usa o que está guardado
const C = 'bh-estoque-v10';
const ARQS = ['./', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png', './config.js', './arte.js', './totem/', './totem/index.html', './totem/totem.webmanifest', './totem/qrcode.js', './totem/comprovante.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(ARQS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; })
      .catch(() => caches.match(e.request, {ignoreSearch: true}).then(h => h || caches.match('./index.html')))
  );
});

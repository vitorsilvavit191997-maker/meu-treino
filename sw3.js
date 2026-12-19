// Meu Treino — funciona sem internet (v3)
const VERSAO = 'meu-treino-v3';
const ARQUIVOS = ['./', './index.html', './style.css', './a1.js', './a2.js', './a3.js', './a4.js', './a5.js', './a6.js', './a7.js', './b1.js', './b2.js', './b3.js', './b4.js', './b5.js', './b6.js', './manifest.webmanifest', './icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSAO).then(c => Promise.allSettled(ARQUIVOS.map(a => c.add(new Request(a, {cache: 'reload'}))))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSAO).then(x => x.put('./index.html', c)); return r; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(r => r || fetch(req).then(n => { if (n.ok) { const c = n.clone(); caches.open(VERSAO).then(x => x.put(req, c)); } return n; })));
});

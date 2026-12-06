/* keeps the pages and pictures on the device so the app opens without a connection; the page itself is always fetched fresh when online */
const CACHE = 'tanken-zukan-25c2635aca0f';
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "assets/c-bass.webp", "assets/c-hercules.webp", "assets/c-houbou.webp", "assets/c-kabuto.webp", "assets/c-kamatsuka.webp", "assets/c-kasago.webp", "assets/c-kinme.webp", "assets/c-mukade.webp", "assets/c-nenbutsu.webp", "assets/c-nokogiri.webp", "assets/c-oniyanma.webp", "assets/c-ruriboshi.webp", "assets/c-sanshouuo.webp", "assets/c-takaashi.webp", "assets/c-unagi.webp", "assets/c-utsubo.webp", "assets/c-yamakagashi.webp", "assets/c-zarigani.webp", "assets/i-book.webp", "assets/i-coin.webp", "assets/i-fcoin.webp", "assets/i-feed.webp", "assets/i-ishi.webp", "assets/i-kai.webp", "assets/i-kinoko.webp", "assets/i-kusa.webp", "assets/i-lens.webp", "assets/i-ochiba.webp", "assets/i-ryuboku.webp", "assets/i-sound.webp", "assets/i-starN.webp", "assets/i-starR.webp", "assets/i-starSR.webp", "assets/i-trap.webp", "assets/s-kawa.jpg", "assets/s-umi.jpg", "assets/s-yama.jpg", "assets/z-bass.webp", "assets/z-hercules.webp", "assets/z-houbou.webp", "assets/z-kabuto.webp", "assets/z-kamatsuka.webp", "assets/z-kasago.webp", "assets/z-kinme.webp", "assets/z-mukade.webp", "assets/z-nenbutsu.webp", "assets/z-nokogiri.webp", "assets/z-oniyanma.webp", "assets/z-ruriboshi.webp", "assets/z-sanshouuo.webp", "assets/z-takaashi.webp", "assets/z-unagi.webp", "assets/z-utsubo.webp", "assets/z-yamakagashi.webp", "assets/z-zarigani.webp"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put('./', cp)); } return res; }).catch(() => caches.match('./').then(r => r || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return res; })));
});

// アプリを更新したら index.html の APP_VERSION と同じ番号にする
const CACHE = 'okuchi-start-v115';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png', './girl/base.jpg', './girl/blink.jpg', './girl/done.gif', './girl/half.jpg', './girl/laugh.jpg', './girl/lookup.jpg', './girl/m1.jpg', './girl/m2.jpg', './girl/m3.jpg', './girl/n1.jpg', './girl/n2.jpg', './girl/nspot.jpg', './girl/p0.jpg', './girl/p1.jpg', './girl/p2.jpg', './girl/p3.jpg', './girl/p4.jpg', './girl/pinch.jpg', './girl/pop.jpg', './girl/pucker.jpg', './girl/rolled.jpg', './girl/scream.jpg', './girl/smile.jpg', './girl/tock.jpg', './girl/wow.jpg', './girl/clip1.jpg', './girl/clip2.jpg', './girl/nlow1.jpg', './girl/nlow2.jpg', './girl/sw1.jpg', './girl/sw2.jpg', './girl/night.jpg', './lib/qrcode.min.js', './lib/jsQR.min.js', './eye3d/base.jpg', './eye3d/closed.jpg', './eye3d/glance.jpg', './eye3d/grin.jpg', './eye3d/grin2.jpg', './eye3d/laugh.jpg', './eye3d/open.jpg', './eye3d/tongue.jpg', './eye3d/wink.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// ネットにつながるときは最新を取りにいき、つながらないときは保存したものを使う
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});

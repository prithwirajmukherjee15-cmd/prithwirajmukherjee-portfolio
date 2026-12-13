// Task board service worker: lets the board open offline and shows reminder notifications.
const CACHE = 'task-board-v2';
const SHELL = ['/play/task-board/', '/play/task-board/manifest.webmanifest', '/play/task-board/favicon.svg',
  '/play/task-board/favicon-32.png', '/play/task-board/icon-192.png', '/play/task-board/icon-512.png', '/play/task-board/apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('task-board-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // the page itself: newest from the network, the saved copy when offline
  if (req.mode === 'navigate' && url.origin === location.origin) {
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('/play/task-board/', copy)); }
      return res;
    }).catch(() => caches.match('/play/task-board/')));
    return;
  }
  // icons and the manifest: saved copy first, refreshed in the background
  if (url.origin === location.origin && url.pathname.startsWith('/play/task-board/')) {
    e.respondWith(caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  // handwriting fonts, so notes look right offline
  if (url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com') {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
  }
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
    const w = wins.find((c) => new URL(c.url).pathname.startsWith('/play/task-board/'));
    return w ? w.focus() : self.clients.openWindow('/play/task-board/');
  }));
});

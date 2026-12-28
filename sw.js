/* 撤掉离线缓存：清空缓存并注销自己，之后页面恢复走网络 */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(ks.map(function (k) { return caches.delete(k); }));
    }).then(function () {
      return self.registration.unregister();
    }).then(function () {
      return self.clients.matchAll({ type: 'window' });
    }).then(function (list) {
      list.forEach(function (c) { if (c.navigate) c.navigate(c.url); });
    }).catch(function () {})
  );
});

self.addEventListener('fetch', function (e) {
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('', { status: 504 });
  }));
});

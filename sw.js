// ملف تشغيل تطبيق الكشك
// بيحفظ ملفات التعرف على الوش (face-api) جوه الموبايل من أول مرة، عشان الكشك يفتح بسرعة حتى لو النت ضعيف
// أي طلب تاني (الصفحة نفسها والبصمة) بيروح للنت عادي من غير تخزين
var CACHE = 'kiosk-face-v1';
var FACE = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1/';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('kiosk-face-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || req.url.indexOf(FACE) !== 0) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
        return res;
      });
    });
  }));
});

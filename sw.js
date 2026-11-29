// ملف تشغيل تطبيق الكشك — مش بيخزّن ولا بيغيّر أي طلب: الصفحة بتشتغل زي ما هي بالظبط
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* سيب الطلب يروح للنت عادي */ });

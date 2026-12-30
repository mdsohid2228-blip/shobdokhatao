const F=['./','index.html','words.js','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('v2').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));

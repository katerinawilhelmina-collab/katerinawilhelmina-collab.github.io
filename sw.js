var CACHE='cmf-v5';
var FILES=["./","app.js","heroes-beep.webp","heroes-cosmo.webp","heroes-hazel.webp","heroes-milo.webp","heroes-sparky.webp","heroes-sprinkle.webp","heroes-wilhelmina.webp","icons-icon-192.png","icons-icon-512.png","icons-maskable-192.png","icons-maskable-512.png","index.html","manifest.webmanifest","pages-beep.png","pages-cosmo.png","pages-hazel.png","pages-milo.png","pages-sparky.png","pages-sprinkle.png","style.css","theme.mp3"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==CACHE;}).map(function(n){return caches.delete(n);}));}));self.clients.claim();});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET'){return;}e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request);}));});

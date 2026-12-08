self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('cours-v1').then(c => c.addAll(['./', './index.html', './manifest.json', './IMG-20261208-WA0940.jpg', './IMG-20261208-WA5193.jpg']))
  );
});
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

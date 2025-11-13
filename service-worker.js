self.addEventListener('install', e=>{
  e.waitUntil(
    caches.open('crypto-stego-cache').then(cache=>{
      return cache.addAll(['index.html','styles.css','app.js','manifest.json','icon.png']);
    })
  );
});

self.addEventListener('fetch', e=>{
  e.respondWith(
    caches.match(e.request).then(resp=>resp || fetch(e.request))
  );
});

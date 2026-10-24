// Deep Service Worker Cache Purge & Instant Redirect to carboxmol-bioinformatics-club.github.io
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => {
        clients.forEach((client) => {
          const url = new URL(client.url);
          if (url.hostname !== 'carboxmol-bioinformatics-club.github.io') {
            client.navigate('https://carboxmol-bioinformatics-club.github.io' + url.pathname + url.search + url.hash);
          }
        });
      })
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.hostname.includes('vercel.app') || url.hostname.includes('wcu-bioinformatics-club')) {
    event.respondWith(
      Response.redirect('https://carboxmol-bioinformatics-club.github.io' + url.pathname + url.search, 308)
    );
    return;
  }
});

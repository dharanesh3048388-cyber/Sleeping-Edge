const CACHE_NAME = 'sleepingedge-sounds-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('sleepingedge-sounds-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Do not cache byte-range responses: media clients may request partial MP3 data.
  if (request.headers.has('range')) return;

  // Cache-first for /sounds/ audio files and manifest so saved mixes keep working offline
  if (url.pathname.includes('/sounds/') && (url.pathname.endsWith('.mp3') || url.pathname.endsWith('/manifest.json'))) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;

        const networkResponse = await fetch(request);
        // Cache only complete successful responses, never partial (206) content.
        if (networkResponse.status === 200) {
          cache.put(request, networkResponse.clone());
        }
        return networkResponse;
      })
    );
  }
});

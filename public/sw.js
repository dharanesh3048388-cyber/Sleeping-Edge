// SleepingEdge ships no audio files: every sound is synthesized in the visitor's
// browser with the Web Audio API. This worker used to cache /sounds/*.mp3, a path
// that has not existed since the move to synthesis, so it could never cache
// anything. It now removes itself and any cache it left behind.
//
// The file is kept rather than deleted so browsers that already registered the
// old worker fetch this version on their next update check and clean up. It can
// be deleted once returning visitors have cycled through.
//
// There is deliberately no fetch handler: requests go straight to the network.

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key.startsWith('sleepingedge-')).map((key) => caches.delete(key))
      );
      await self.registration.unregister();
    })()
  );
});

// 1. Force the new worker to activate immediately over the old Gatsby one
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

// 2. Wipe out all old Gatsby caches and unregister
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          return caches.delete(cacheName); // Delete the old files
        })
      );
    }).then(() => {
      return self.registration.unregister(); // Kill the worker
    })
  );
});

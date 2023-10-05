const cacheName = 'v1';

const cacheClone = async (e) => {
  const res = await fetch(e.request);
  const resClone = res.clone();

  const cache = await caches.open(cacheName);
  await cache.put(e.request, resClone);
  return res;
};

const fetchEvent = () => {
  self.addEventListener('fetch', (e) => {
    e.respondWith(
      cacheClone(e)
        .catch(() => caches.match(e.request))
        .then((res) => res)
    );
  });
};

// Add an "install" event listener
self.addEventListener('install', (e) => {
  e.waitUntil(
    // Perform any necessary setup tasks here
    // You can cache initial assets or do other setup work
    // For example:
    caches.open(cacheName).then((cache) => {
      return cache.addAll([
        //'/path/to/asset1',
        //'/path/to/asset2',
        // Add more assets to cache as needed
      ]);
    })
  );
});

fetchEvent();

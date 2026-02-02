const CACHE_NAME = 'ai-manager-v2';

const ASSETS = [
  '/LIST_AI/',
  '/LIST_AI/index.html',
  '/LIST_AI/manifest.json',
  '/LIST_AI/icon-192.png',
  '/LIST_AI/icon-512.png'
];

// Install
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

// Activate
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});

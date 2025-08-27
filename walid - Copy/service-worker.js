// A unique name for your cache
const CACHE_NAME = 'local-ledger-v1';

// The list of all files to be cached for offline use
const URLS_TO_CACHE = [
  // HTML Files
  './',
  './index.html',
  './orders.html',
  './products.html',
  './borrowers.html',
  './statistics.html',
  './import_export.html',

  // CSS Files
  './css/shared.css',
  './css/orders.css',
  './css/products.css',
  './css/borrowers.css',
  './css/statistics.css',

  // JavaScript Core & Logic Files
  './js/db.js',
  './js/language.js',
  './js/orders.js',
  './js/products.js',
  './js/borrowers.js',
  './js/statistics.js',
  './js/import_export.js',

  // JavaScript UI Files
  './ui/orders_ui.js',
  './ui/products_ui.js',
  './ui/borrowers_ui.js',
  './ui/statistics_ui.js',

  // Language Files
  './languages/en.json',
  './languages/fr.json',
  './languages/ar.json',

  // External Libraries
  'https://sql.js.org/dist/sql-wasm.js',
  'https://cdn.jsdelivr.net/npm/chart.js',
  'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css',
  
  // PWA Icons (to be created in Step 6)
  './icons/icon-192x192.png',
  './icons/icon-512x512.png'
];

// Install event: open the cache and add all the files to it
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and caching essential files.');
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

// Fetch event: serve cached content when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // If the resource is in the cache, return it.
        if (response) {
          return response;
        }
        // Otherwise, fetch the resource from the network.
        return fetch(event.request);
      })
  );
});
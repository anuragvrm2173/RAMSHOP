const CACHE_NAME = 'bakaya-reminder-v11';

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './pdf-docs.js',
  './cloud-sync.js',
  './manifest.json',
  './icon.svg',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './vendor/jspdf.umd.min.js',
  './fonts/noto-sans-devanagari-devanagari-400-normal.woff2',
  './fonts/noto-sans-devanagari-devanagari-500-normal.woff2',
  './fonts/noto-sans-devanagari-devanagari-600-normal.woff2',
  './fonts/noto-sans-devanagari-devanagari-700-normal.woff2',
  './fonts/noto-sans-devanagari-extra-400-normal.woff2',
  './fonts/noto-sans-devanagari-extra-500-normal.woff2',
  './fonts/noto-sans-devanagari-extra-600-normal.woff2',
  './fonts/noto-sans-devanagari-extra-700-normal.woff2',
  './fonts/noto-sans-devanagari-latin-400-normal.woff2',
  './fonts/noto-sans-devanagari-latin-500-normal.woff2',
  './fonts/noto-sans-devanagari-latin-600-normal.woff2',
  './fonts/noto-sans-devanagari-latin-700-normal.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // बाहरी क्लाउड/API कॉल को सर्विस वर्कर कैश न करे
  if (url.origin !== self.location.origin) return;

  // फॉन्ट और vendor फाइलें: कैश-फर्स्ट (तुरंत लोड और ऑफ़लाइन सपोर्ट)
  const isStaticAsset = url.pathname.includes('/fonts/') ||
    url.pathname.includes('/vendor/') ||
    url.pathname.endsWith('.svg');

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
    return;
  }

  // HTML / CSS / JS: नेटवर्क-फर्स्ट, ऑफ़लाइन होने पर कैश से लोड
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
  );
});

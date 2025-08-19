
const VERSION = 'v1.0.0';
const CACHE_NAME = `fahimit-cache-${VERSION}`;

// Files to precache (add PDFs as needed)
const PRECACHE = [
  './',
  './index.html',
  './network.html',
  './cybersecurity.html',
  './offline.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  // PDFs
  './files/Operating_System_Fahim.pdf',
  './files/Networks_Fahim.pdf',
  './files/Signal.pdf',
  './files/Transmission_Medium.pdf',
  './files/Wireless_Transmission_Waves.pdf',
  './files/SNML_Protocol_Fahim.pdf',
  './files/ARP_RARP_Protocol.pdf',
  './files/Cybersecurity_Intro.pdf',
  './files/Network_Security.pdf',
  './files/Lesson1_Talnet_Admin.pdf',
  './files/Lesson2_SSH.pdf',
  './files/Lesson3_Password_Recovery.pdf',
  './files/Lesson4_Views_Roles.pdf',
  './files/Lesson5_Image_Recovery.pdf'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : null)))
    )
  );
  self.clients.claim();
});

// Network-first for pages, cache-first for assets & PDFs
self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(() => caches.match('./offline.html'))
    );
    return;
  }

  if (/\.(?:png|jpg|jpeg|webp|gif|svg|css|js|pdf)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        const resClone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, resClone));
        return res;
      }).catch(() => cached))
    );
    return;
  }

  event.respondWith(
    fetch(req).catch(() => caches.match(req))
  );
});

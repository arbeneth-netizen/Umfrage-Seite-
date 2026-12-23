// Service Worker: macht Votum installierbar und offline spielbar.
// Online wird immer zuerst das Netz gefragt (alles bleibt aktuell); ohne Netz kommt die abgelegte Kopie.
// Live-Verbindungen (Socket.io), Schnittstellen und QR-Codes werden nie zwischengespeichert.
const CACHE = 'votum-v5';
// Wappen (/crest/<hash>) ändern sich nie: eigener Speicher, der auch Versionswechsel überlebt
const CRESTS = 'votum-crests';
const CORE = [
  '/', '/index.html', '/play.html', '/offline.html', '/manifest.webmanifest',
  '/style.css', '/arena.css', '/duel.css', '/bomb.css', '/offline.css',
  '/common.js', '/arena-sound.js', '/offline.js', '/offline-data.js', '/clubs.js', '/bomb-sound.js', '/bomb-ui.js',
  '/questions.js', '/questions-more.js', '/decks.js', '/decks-hints.js',
  '/quiz.js', '/quiz-more.js', '/quiz-more2.js', '/quiz-more3.js', '/quiz-more4.js', '/quiz-more5.js', '/quiz-school.js', '/quiz-sprache.js', '/quiz-final.js',
  '/careers.js', '/careers-more.js',
  '/icon.svg', '/icon-180.png', '/icon-192.png', '/icon-512.png',
  '/logos/host.svg', '/logos/open.svg', '/logos/said.svg', '/logos/impostor.svg', '/logos/quiz.svg', '/logos/career.svg', '/logos/duel.svg', '/logos/bomb.svg',
];
const NEVER = [/^\/socket\.io\//, /^\/api\//, /^\/qr\.svg/];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  // einzeln laden: eine fehlende Datei soll nicht alles verhindern
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(CORE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE && k !== CRESTS) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || NEVER.some((r) => r.test(url.pathname))) return;
  // Wappen: erst lokal, sonst einmal vom Server holen und ablegen
  if (/^\/crest\/[0-9a-f]+$/.test(url.pathname)) {
    e.respondWith((async () => {
      const cache = await caches.open(CRESTS);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone()).catch(() => {});
      return res;
    })());
    return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok && res.type === 'basic') cache.put(req, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: req.mode === 'navigate' || url.pathname.endsWith('.html') });
      if (hit) return hit;
      // Seite nicht abgelegt → Offline-Spiele anbieten
      if (req.mode === 'navigate') return (await cache.match('/offline.html')) || Response.error();
      return Response.error();
    }
  })());
});

// Krishi Vaani service worker: lets the app open without internet.
// - Pages: network first, fall back to the saved copy.
// - Built files and fonts: saved copy first (they never change once built).
// - /api: always network (the app has its own offline fallback).
// Works at "/" (Docker) and under a sub-path (e.g. GitHub Pages /krishi-vaani/).

const CACHE = 'krishi-vaani-v2';
const SCOPE = new URL(self.registration.scope).pathname; // e.g. "/" or "/krishi-vaani/"
const SHELL = [SCOPE, `${SCOPE}manifest.webmanifest`, `${SCOPE}icon.svg`];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(SCOPE, response.clone());
    return response;
  } catch {
    return (await cache.match(SCOPE)) || Response.error();
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith(`${SCOPE}api/`)) return;
    if (request.mode === 'navigate') {
      event.respondWith(networkFirst(request));
      return;
    }
    if (url.pathname.startsWith(`${SCOPE}assets/`) || SHELL.includes(url.pathname)) {
      event.respondWith(cacheFirst(request));
    }
    return;
  }

  if (FONT_HOSTS.includes(url.hostname)) {
    event.respondWith(cacheFirst(request).catch(() => Response.error()));
  }
});

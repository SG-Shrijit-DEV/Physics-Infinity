/* Physics Infinity service worker — runtime caching so a chapter you have opened
   stays readable with no network. Network-first for pages (never serve stale
   content when the network is up), cache-first for build assets. */

const VERSION = "pi-v1";
const PAGES = `${VERSION}-pages`;
const ASSETS = `${VERSION}-assets`;
const OFFLINE_URL = "/offline";

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PAGES);
      // Pre-cache the fallback shell so a cold offline visit still renders something.
      await cache.addAll([OFFLINE_URL]).catch(() => {});
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never cache video embeds, API routes or the service worker itself.
  if (url.pathname.startsWith("/_next/image") || url.pathname === "/sw.js") return;

  // Static build output and fonts: cache-first, they are content-hashed.
  if (url.pathname.startsWith("/_next/static/") || /\.(css|js|woff2?|png|jpg|svg|webp|avif|ico)$/.test(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(ASSETS);
        const hit = await cache.match(request);
        if (hit) return hit;
        try {
          const res = await fetch(request);
          if (res.ok) cache.put(request, res.clone());
          return res;
        } catch {
          return hit ?? Response.error();
        }
      })(),
    );
    return;
  }

  // Page navigations: network first, fall back to the last copy we saw, then /offline.
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(PAGES);
        try {
          const res = await fetch(request);
          if (res.ok) cache.put(request, res.clone());
          return res;
        } catch {
          const hit = await cache.match(request);
          if (hit) return hit;
          const offline = await cache.match(OFFLINE_URL);
          return offline ?? new Response("Offline — open this page once while online.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        }
      })(),
    );
  }
});

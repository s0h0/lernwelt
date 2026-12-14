'use strict';
const CACHE = 'lernwelt-v26',
  scope = self.registration.scope;
const base = [
  'assets/learning.css',
  'assets/missions.css',
  'assets/workshop.css',
  'core/learning/missions.mjs',
  'core/learning/workshop.mjs',
  'assets/theme.css',
  'core/learning/app.mjs',
  'core/learning/content.mjs',
  'core/learning/engine.mjs',
  'core/learning/ui.mjs',
  '',
  'index.html',
  'assets/portal.css',
  'assets/icon.svg',
  'core/profiles.js',
  'core/portal.js',
  'core/catalog.json',
  'manifest.webmanifest',
  'core/analytics.js?v=2026.12.14.8',
  'privacy.html',
  'license.html',
];
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const c = await caches.open(CACHE);
      await c.addAll(base.map((p) => new URL(p, scope).href));
      const r = await c.match(new URL('core/catalog.json', scope).href);
      const catalog = await r.json();
      const paths = catalog.modules
        .filter((m) => m.status === 'published')
        .flatMap((m) => [
          new URL(m.path, scope).href,
          ...(m.assets || []).map((a) => new URL(a, new URL(m.path, scope)).href),
        ]);
      await c.addAll(paths);
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith('lernwelt-') && key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener('fetch', (event) => {
  const req = event.request,
    u = new URL(req.url);
  if (req.method !== 'GET' || !u.href.startsWith(scope) || u.pathname.endsWith('/core/analytics-config.json'))
    return;
  event.respondWith(
    (async () => {
      const c = await caches.open(CACHE);
      try {
        const r = await fetch(req, { cache: 'no-cache' });
        if (r.ok && r.type === 'basic') await c.put(req, r.clone()).catch(() => {});
        return r;
      } catch (e) {
        const cached = await c.match(req, { ignoreSearch: true });
        if (cached) return cached;
        if (req.mode === 'navigate') {
          const path = u.pathname.endsWith('/') ? u.pathname + 'index.html' : u.pathname;
          const page = await c.match(new URL(path, u.origin).href);
          if (page) return page;
          return new Response(
            'Diese Lernwelt ist offline noch nicht verfügbar. Bitte einmal online öffnen.',
            { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
          );
        }
        return Response.error();
      }
    })(),
  );
});

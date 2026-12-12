/* global self, caches, fetch, Response, URL */
import { PrecacheController, PrecacheRoute } from 'workbox-precaching';
import { NavigationRoute, registerRoute } from 'workbox-routing';

const files = new PrecacheController();
files.addToCacheList(self.__WB_MANIFEST);

self.addEventListener('install', event => {
  files.install(event);
  event.waitUntil(self.skipWaiting());
});

// Workbox normally removes old chunks on activation. A quiz still running in
// another tab may import them later. Keep each retired asset for the lifetime
// of the windows present when it retired, pruning on subsequent activations.
async function retireOldFiles() {
  const cache = await caches.open(files.strategy.cacheName);
  const index = '/__ah_retired_assets__';
  const metadata = await cache.match(index);
  const retired = metadata ? await metadata.json() : {};
  const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  const live = new Set(windows.map(client => client.id));
  const current = new Set(files.getURLsToCacheKeys().values());
  const keep = {};
  for (const request of await cache.keys()) {
    if (current.has(request.url)) continue;
    const { pathname } = new URL(request.url);
    if (pathname === index) continue;
    if (pathname.startsWith('/assets/')) {
      const owners = retired[request.url] ?? [...live];
      if (owners.some(id => live.has(id))) {
        keep[request.url] = owners;
        continue;
      }
    }
    await cache.delete(request);
  }
  await cache.put(index, Response.json(keep));
}

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
  event.waitUntil(retireOldFiles());
});

// A real navigation should see the current deployment even before this
// browser checks for a new worker. Never store private or API responses.
registerRoute(new NavigationRoute(async ({ request }) => {
  let response;
  try {
    response = await fetch(request, { cache: 'no-cache' });
    if (response.status < 500) return response;
  } catch { /* Offline */ }
  return (await files.matchPrecache('/index.html')) ?? response ?? Response.error();
}, { denylist: [/^\/(?:arsip-uas|api|assets)(?:\/|$)/] }));

registerRoute(new PrecacheRoute(files));
registerRoute(
  ({ sameOrigin, url }) => sameOrigin && url.pathname.startsWith('/assets/'),
  async ({ request }) => {
    const cache = await caches.open(files.strategy.cacheName);
    return (await cache.match(request)) ?? fetch(request);
  },
);

/* Quest Notas - service worker. Aumente VERSION a cada release. */
const VERSION = 'v16';
const PREFIXO = 'quest-notas-';
const CACHE = PREFIXO + VERSION;
const REDE_PRIMEIRO = /\.(html|js|css|json|webmanifest)$/i;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    let lista = ['./', 'index.html'];
    try { lista = await (await fetch(new URL('precache.json', self.registration.scope), { cache: 'reload' })).json(); } catch (_) {}
    // tolerante: um arquivo ausente não impede a instalação
    await Promise.all(lista.map(u => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIXO) && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => { if (e.data === 'versao' && e.ports[0]) e.ports[0].postMessage(CACHE); });

async function guardar(req, res) {
  if (res && res.ok && res.type === 'basic') (await caches.open(CACHE)).put(req, res.clone());
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const ehPagina = req.mode === 'navigate' || url.pathname.endsWith('/') || REDE_PRIMEIRO.test(url.pathname);
  if (ehPagina) {
    e.respondWith(fetch(req).then(r => guardar(req, r)).catch(async () =>
      (await caches.match(req, { ignoreSearch: true })) ||
      (req.mode === 'navigate' ? await caches.match(new URL('index.html', self.registration.scope).href) : undefined) ||
      Response.error()));
  } else {
    e.respondWith((async () => {
      const c = await caches.match(req);
      if (c) return c;
      try { return await guardar(req, await fetch(req)); } catch (_) { return Response.error(); }
    })());
  }
});

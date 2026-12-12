// Service worker: abre offline e atualiza sozinho.
// HTML/JS/CSS: rede primeiro (pega a versão nova), cache se estiver offline.
// Imagens: cache primeiro (não mudam), preenchidas no primeiro uso.
const V='cdr-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const img=/\.(png|webp|jpg)$/.test(r.url);
  e.respondWith(img?caches.match(r).then(c=>c||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x})):
    fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r)))});

// Uso: NODE_PATH=$(npm root -g) node tests/pwa.js  (sobe e encerra seu próprio servidor)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  const p = path.join(raiz, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(raiz) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': tipos[path.extname(p)] || 'application/octet-stream' }); r.end(fs.readFileSync(p));
});
let falhas = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FALHA ') + m); if (!c) falhas++; };
(async () => {
  await new Promise(r => srv.listen(0, r));
  const base = 'http://localhost:' + srv.address().port + '/';
  const b = await chromium.launch(); const ctx = await b.newContext(); const pg = await ctx.newPage();
  await pg.goto(base + 'tests/harness-pwa.html');
  await pg.evaluate(() => caches.open('quest-notas-antigo').then(c => c.put('/x', new Response('x'))));
  await pg.evaluate(() => caches.open('outro-app').then(c => c.put('/x', new Response('x'))));
  await pg.reload(); await pg.evaluate(() => window.pronto);
  await pg.waitForFunction(() => navigator.serviceWorker.controller || true);
  await pg.waitForTimeout(1500);
  const info = await pg.evaluate(async () => {
    const nomes = await caches.keys(); const c = await caches.open('quest-notas-v1');
    return { nomes, n: (await c.keys()).length };
  });
  const lista = JSON.parse(fs.readFileSync(path.join(raiz, 'precache.json')));
  const existentes = lista.filter(f => f !== './' && fs.existsSync(path.join(raiz, f)));
  ok(info.nomes.includes('quest-notas-v1'), 'cache versionado quest-notas-v1 existe');
  ok(!info.nomes.includes('quest-notas-antigo'), 'cache antigo quest-notas-antigo removido');
  ok(info.nomes.includes('outro-app'), 'cache de outro app preservado');
  ok(info.n === existentes.length, `pré-cache: ${info.n} entradas (arquivos existentes: ${existentes.length})`);
  // recarrega para o SW controlar a página; busca item sob demanda online
  await pg.reload(); await pg.waitForFunction(() => navigator.serviceWorker.controller);
  const item = '/assets/items/armours_shade_r0c0.png';
  ok((await pg.evaluate(u => fetch(u).then(r => r.status), item)) === 200, 'item sob demanda online 200');
  await pg.waitForTimeout(300);
  ok(await pg.evaluate(u => caches.match(u).then(Boolean), item), 'item sob demanda foi cacheado');
  await ctx.setOffline(true);
  await pg.reload();
  ok((await pg.title()) === 'harness pwa', 'recarregar offline serve a página do cache');
  ok((await pg.evaluate(u => fetch(u).then(r => r.status), item)) === 200, 'item cacheado offline 200');
  ok((await pg.evaluate(() => fetch('/assets/creatures/mon50_10.png').then(r => r.status))) === 200, 'ovo (pré-cache) offline 200');
  ok((await pg.evaluate(() => fetch('/assets/items/nao-existe.png').then(r => r.status, () => 'erro'))) === 'erro', 'item não cacheado offline falha limpo');
  const v = await pg.evaluate(() => new Promise(res => { const c = new MessageChannel(); c.port1.onmessage = e => res(e.data); navigator.serviceWorker.controller.postMessage('versao', [c.port2]); }));
  ok(v === 'quest-notas-v1', 'SW reporta versão ' + v);
  await b.close(); srv.close();
  console.log(falhas ? 'FALHAS: ' + falhas : 'TUDO OK'); process.exit(falhas ? 1 : 0);
})().catch(e => { console.error(e); srv.close(); process.exit(1); });

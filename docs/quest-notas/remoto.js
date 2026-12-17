/* Quest Notas — modo REMOTO (tema Pokémon publicado sem nenhuma imagem protegida).
   O site hospeda só código + metadados. As imagens são baixadas pelo celular direto dos repositórios originais
   (PokeAPI/sprites e PMDCollab/SpriteCollab, ambos com CORS aberto), montadas aqui no mesmo formato do pacote local
   e guardadas no Cache do navegador. Caminhos virtuais "assets-remoto/..." são interceptados em <img>.src. */
(function (root) {
  'use strict';
  var CACHE = 'quest-remoto-v1', ACTS = ['idle', 'walkR', 'walkL', 'attack', 'hurt'];
  var cfg = null, man = null, blobs = {}, queue = [], running = 0, MAXC = 6;

  function limit(fn) { return new Promise(function (ok, no) { queue.push([fn, ok, no]); pump(); }); }
  function pump() {
    while (running < MAXC && queue.length) {
      var j = queue.shift(); running++;
      Promise.resolve().then(j[0]).then(j[1], j[2]).then(function () { running--; pump(); });
    }
  }
  function fetchBitmap(url) {
    return fetch(url, { mode: 'cors' }).then(function (r) { if (!r.ok) throw new Error(r.status + ' ' + url); return r.blob(); }).then(createImageBitmap);
  }
  function toBlob(c) { return new Promise(function (ok, no) { c.toBlob(function (b) { b ? ok(b) : no(new Error('toBlob')); }, 'image/png'); }); }
  function bbox(c) {
    var g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data, x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
    for (var y = 0; y < c.height; y++) for (var x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 0) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return x1 < 0 ? null : [x0, y0, x1 - x0 + 1, y1 - y0 + 1];
  }
  function canvasOf(bmp) { var c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height; c.getContext('2d').drawImage(bmp, 0, 0); return c; }

  // ---- geradores (um por tipo de caminho virtual) ----
  function genStatic(name) { // criaturas/ovo: sprite BW recortado ao conteúdo
    return fetchBitmap(cfg.pokeapi + 'pokemon/versions/generation-v/black-white/' + name).then(function (b) {
      var c = canvasOf(b), bb = bbox(c); if (!bb) throw new Error('vazio ' + name);
      var o = document.createElement('canvas'); o.width = bb[2]; o.height = bb[3]; o.getContext('2d').drawImage(c, bb[0], bb[1], bb[2], bb[3], 0, 0, bb[2], bb[3]);
      return toBlob(o);
    });
  }
  function genItem(name) { return fetch(cfg.pokeapi + 'items/' + name, { mode: 'cors' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }); }
  function genPmd(file, onlyIdle) { // monta a folha de 5 linhas (idle, walkR, walkL, attack, hurt) a partir das folhas do SpriteCollab
    var p = man.creatures.pmd[file]; if (!p || !p.rec) return Promise.reject(new Error('sem receita ' + file));
    var dex = ('000' + parseInt(file, 10)).slice(-4), need = {}, keys = onlyIdle ? ['idle'] : ACTS;
    keys.forEach(function (k) { need[p.rec[k].f] = 1; });
    var names = Object.keys(need);
    return Promise.all(names.map(function (n) { return fetchBitmap(cfg.pmd + dex + '/' + n + '-Anim.png'); })).then(function (bms) {
      var src = {}; names.forEach(function (n, i) { src[n] = bms[i]; });
      var out = document.createElement('canvas'); out.width = p.cw * p.cols; out.height = p.ch * ACTS.length; var g = out.getContext('2d');
      g.imageSmoothingEnabled = false;
      ACTS.forEach(function (key, r) {
        if (keys.indexOf(key) < 0) return;
        var q = p.rec[key], dy = r * p.ch + Math.floor(.8 * p.ch) - Math.floor(.8 * q.fh);
        for (var c = 0; c < q.k; c++) g.drawImage(src[q.f], c * q.fw, q.row * q.fh, q.fw, q.fh, c * p.cw + Math.floor(p.cw / 2) - Math.floor(q.fw / 2), dy, q.fw, q.fh);
      });
      return toBlob(out);
    });
  }
  function generate(path) {
    var m;
    if ((m = /^creatures\/pmd\/(\d+\.png)$/.exec(path))) return genPmd(m[1], false);
    if ((m = /^creatures\/pmd\/(\d+\.png)\.idle$/.exec(path))) return genPmd(m[1], true);
    if ((m = /^creatures\/([\w-]+\.png)$/.exec(path))) return genStatic(m[1]);
    if ((m = /^items\/([\w-]+\.png)$/.exec(path))) return genItem(m[1]);
    return Promise.reject(new Error('caminho remoto desconhecido: ' + path));
  }

  function cacheReq(path) { return new Request(location.origin + '/__remoto/' + path); }
  function resolve(path) {
    if (blobs[path]) return blobs[path];
    return (blobs[path] = (async function () {
      var cache = null;
      try { cache = root.caches ? await caches.open(CACHE) : null; } catch (e) {}
      var hit = cache && await cache.match(cacheReq(path)).catch(function () { return null; });
      var blob = hit ? await hit.blob() : await limit(function () { return generate(path); });
      if (!hit && cache) { try { await cache.put(cacheReq(path), new Response(blob, { headers: { 'content-type': 'image/png' } })); } catch (e) {} }
      return URL.createObjectURL(blob);
    })().catch(function (e) { delete blobs[path]; throw e; }));
  }

  function install() {
    var d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
    Object.defineProperty(HTMLImageElement.prototype, 'src', {
      configurable: true, enumerable: d.enumerable, get: d.get,
      set: function (v) {
        var s = String(v), i = s.indexOf('assets-remoto/'), self = this;
        if (i < 0 || (i > 0 && !/^(\.\/|\/|https?:\/\/[^/]+\/([\w-]+\/)?)$/.test(s.slice(0, i)))) return d.set.call(this, v);
        resolve(s.slice(i + 14)).then(function (u) { d.set.call(self, u); }, function () { self.dispatchEvent(new Event('error')); });
      }
    });
  }

  root.QuestRemote = {
    active: false,
    /** Chamado pelo main.js quando o manifest tem "remote". */
    init: function (manifest) { man = manifest; cfg = manifest.remote; if (!cfg || this.active) return; this.active = true; install(); },
    /** Caminho da folha usada só para miniaturas (apenas o idle, 1 download em vez de 3). */
    thumbPath: function (sheet) { return this.active ? sheet + '.idle' : sheet; }
  };
})(window);

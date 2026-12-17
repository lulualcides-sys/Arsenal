/* Quest Notas — painel MODO TESTE (opcional): libera todo o conteúdo e dispara cada animação.
   Só aparece com ?teste=1 ou window.__TESTE. QuestUI.Teste.mount(petRoot, ctx). */
(function (root) {
  'use strict';
  const UI = (root.QuestUI = root.QuestUI || {});
  function el(tag, cls, text, attrs) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function on() { return !!root.__TESTE || /[?&]teste=1\b/.test(location.search); }

  function mount(host, ctx) {
    if (!on()) return;
    const { store, manifest, game } = ctx;
    const toast = ctx.toast || function () {};
    const sec = el('section', 'qt-box');
    sec.style.cssText = 'margin:14px 8px;padding:10px;border:2px dashed #7dff6b;border-radius:10px;background:#1d1a3a;color:#e8e6ff;font-family:system-ui,sans-serif';
    sec.appendChild(el('h3', null, '🧪 Modo teste'));
    sec.firstChild.style.cssText = 'margin:0 0 8px;font-size:16px;color:#7dff6b';
    const btnCss = 'min-height:44px;margin:3px;padding:0 12px;background:#3a3566;color:#e8e6ff;border:2px solid #5a54a0;border-radius:8px;font-size:14px';
    function row(title) { const p = el('p', null, title); p.style.cssText = 'margin:10px 0 2px;font-size:12px;opacity:.8'; sec.appendChild(p); const d = el('div'); sec.appendChild(d); return d; }
    function btn(d, label, fn) { const b = el('button', null, label, { type: 'button' }); b.style.cssText = btnCss; b.addEventListener('click', async () => { try { await fn(); } catch (e) { toast(String(e && e.message || e)); } }); d.appendChild(b); return b; }
    function remount() {
      const sh = document.getElementById('tab-shelf'); if (sh && root.QuestUI.Shelf) root.QuestUI.Shelf.mount(sh, ctx);
      const dx = document.getElementById('tab-dex'); if (dx && root.QuestUI.Dex) root.QuestUI.Dex.mount(dx, ctx);
      root.QuestUI.Pet.mount(host, ctx);
      if (manifest.credits) { const c = el('p', 'credits', manifest.credits); c.style.cssText = 'margin:14px 8px;font-size:11px;color:#8a85b8'; host.appendChild(c); }
      mount(host, ctx);
    }
    function edit(fn) {
      const s = JSON.parse(store.exportJSON()); fn(s);
      const r = store.importJSON(JSON.stringify(s)); if (!r.ok) throw new Error(r.error);
      game.refresh(); remount();
    }
    const lines = manifest.creatures.lines;

    const a = row('Conteúdo');
    btn(a, 'Liberar todos os itens', () => edit(s => { s.owned = {}; manifest.items.forEach(i => { s.owned[i.file] = 1; }); }));
    btn(a, 'Capturar todos os Pokémon', () => edit(s => { if (s.line == null) { s.line = 0; s.hatched = true; } s.party = []; lines.forEach((l, i) => { if (i !== s.line) s.party.push({ line: i, name: String(l.name).split(' › ')[0].slice(0, 20), level: 1, xp: 0 }); }); s.dex = lines.map((l, i) => i); }));
    btn(a, 'Esvaziar time', () => edit(s => { s.party = []; s.dex = s.line == null ? [] : [s.line]; }));
    btn(a, 'Zerar estante', () => edit(s => { s.owned = {}; }));

    const b = row('Nível (evolui em 8 e 15; fundos em 5 e 10)');
    [[1, 'Nv 1'], [7, 'Nv 7'], [8, 'Nv 8'], [14, 'Nv 14'], [15, 'Nv 15'], [30, 'Nv 30']].forEach(p => btn(b, p[1], () => edit(s => { if (s.line == null) s.line = 0; s.hatched = true; s.level = p[0]; s.xp = 0; })));

    const c = row('Escolher Pokémon (' + lines.length + ' linhas)');
    const sel = el('select', null, null, { 'aria-label': 'Escolher Pokémon' });
    sel.style.cssText = 'min-height:44px;width:100%;background:#14122a;color:#e8e6ff;border:2px solid #3a3566;border-radius:8px;padding:0 8px;font-size:15px';
    lines.forEach((l, i) => sel.appendChild(el('option', null, l.name, { value: String(i) })));
    sel.value = String(store.get().line == null ? 0 : store.get().line);
    c.appendChild(sel);
    btn(c, 'Usar este Pokémon', () => edit(s => { s.line = +sel.value; s.hatched = true; }));
    btn(c, 'Voltar ao ovo', () => edit(s => { s.line = +sel.value; s.hatched = false; s.level = 1; s.xp = 0; }));

    const d = row('Disparar animações');
    ['easy', 'medium', 'hard', 'epic'].forEach(k => btn(d, 'Ataque ' + k, () => game.play({ award: { xp: 30, factor: 1 }, task: { diff: k }, levelsGained: 0 })));
    btn(d, 'Dano (atrasada)', () => game.play({ award: { xp: 10, factor: 0.3 }, task: { diff: 'easy' }, levelsGained: 0 }));
    btn(d, 'Evolução', async () => {
      const s = store.get(), ln = lines[s.line == null ? 0 : s.line], st = ln.stages.length;
      const cur = Math.min(s.level >= 15 ? 2 : s.level >= 8 ? 1 : 0, st - 1);
      if (cur >= st - 1) { toast('Já está na forma final. Use Nv 1 ou Nv 7 para rever a evolução.'); return; }
      const nx = cur + 1, thr = nx === 1 ? 8 : 15;
      edit(x => { x.line = s.line == null ? 0 : s.line; x.hatched = true; x.level = thr - 1; x.xp = 0; });
      await game.play({ award: { xp: 0 }, evolved: true, after: { level: thr, xp: 0, stage: nx } });
      edit(x => { x.level = thr; x.xp = 0; });
    });
    const wildIdx = () => { const dex = new Set(store.get().dex || []); const free = lines.map((l, i) => i).filter(i => !dex.has(i)); const pool = free.length ? free : lines.map((l, i) => i); return pool[Math.floor(Math.random() * pool.length)]; };
    btn(d, 'Encontro: captura', () => game.play({ award: { xp: 0 }, encounter: { line: wildIdx(), caught: true, ball: 'poke-ball.png' } }));
    btn(d, 'Encontro: escapa', () => game.play({ award: { xp: 0 }, encounter: { line: wildIdx(), caught: false, ball: 'poke-ball.png' } }));
    btn(d, 'Chocar ovo', () => game.play({ award: { xp: 0 }, hatched: true }));
    btn(d, 'Subir de nível', async () => {
      const lv = store.get().level + 1;
      await game.play({ award: { xp: 0 }, levelsGained: 1, after: { level: lv, xp: 0, stage: 0 } });
      edit(x => { x.level = lv; x.xp = 0; });
    });
    ['common', 'rare', 'epic', 'legendary'].filter(r => manifest.items.some(i => i.rarity === r)).forEach(r => btn(d, 'Drop ' + r, () => { const it = manifest.items.filter(i => i.rarity === r)[0]; return game.play({ award: { xp: 0 }, drop: { file: it.file, rarity: r, category: it.category } }); }));

    host.appendChild(sec);
  }
  UI.Teste = { mount: mount, enabled: on };
})(window);

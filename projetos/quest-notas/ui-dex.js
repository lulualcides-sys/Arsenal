/* Quest Notas — aba POKÉDEX / TIME. QuestUI.Dex.mount(rootEl, ctx): coleção de linhas capturadas e troca do pet ativo. */
(function (root) {
  'use strict';
  const UI = (root.QuestUI = root.QuestUI || {});
  function el(tag, cls, text, attrs) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); return e; }
  const src = f => ((root.QuestPaths && root.QuestPaths.creatures) || 'assets/creatures/') + f;
  const species = ln => String(ln.name || 'Pet').split(' › ')[0];

  const sheets = {};
  function loadSheet(u) { return sheets[u] || (sheets[u] = new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = u; })); }
  /** Miniatura com o sprite PMD (mesmo do pet animado): 1º quadro do idle recortado e ampliado em escala inteira. */
  function pmdThumb(manifest, file, box) {
    const pmd = manifest.creatures.pmd && manifest.creatures.pmd[file]; if (!pmd) return null;
    const c = document.createElement('canvas'); c.className = 'qd-thumb'; c.width = 1; c.height = 1;
    const go = () => loadSheet(src('pmd/' + (root.QuestRemote ? root.QuestRemote.thumbPath(pmd.sheet) : pmd.sheet))).then(im => {
      const a = pmd.actions.idle, col = a.seq[0][0], t = document.createElement('canvas'); t.width = pmd.cw; t.height = pmd.ch;
      const g = t.getContext('2d'); g.drawImage(im, col * pmd.cw, a.row * pmd.ch, pmd.cw, pmd.ch, 0, 0, pmd.cw, pmd.ch);
      const d = g.getImageData(0, 0, pmd.cw, pmd.ch).data; let x0 = pmd.cw, y0 = pmd.ch, x1 = -1, y1 = -1;
      for (let y = 0; y < pmd.ch; y++) for (let x = 0; x < pmd.cw; x++) if (d[(y * pmd.cw + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 < 0) return; const w = x1 - x0 + 1, h = y1 - y0 + 1; c.width = w; c.height = h; c.getContext('2d').drawImage(t, x0, y0, w, h, 0, 0, w, h);
      const k = Math.max(1, Math.min(Math.floor(box / w), Math.floor(box / h))); c.style.width = w * k + 'px'; c.style.height = h * k + 'px';
    }).catch(() => {});
    if (root.IntersectionObserver) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: '200px' }); io.observe(c); } else go();
    return c;
  }
  UI.pmdThumb = pmdThumb;

  function mount(rootEl, ctx) {
    const { store, manifest, game } = ctx, QL = root.QuestLogic;
    const toast = ctx.toast || function () {};
    const lines = manifest.creatures.lines;
    const st = { q: '', only: false };
    rootEl.textContent = ''; rootEl.classList.add('qd-root');

    const sum = el('section', 'qd-sum');
    const top = el('div', 'qd-top'), count = el('strong', 'qd-count'), sub = el('span', 'qd-sub', 'Pokémon capturados');
    top.append(count, sub);
    const bar = el('div', 'qd-bar'), fill = el('div', 'qd-fill'); bar.appendChild(fill);
    const hint = el('p', 'qd-hint', 'Ao concluir tarefas, um Pokémon selvagem pode aparecer. Tenha Poké Balls na Estante para capturar mais fácil. Toque em um capturado para treinar com ele.');
    sum.append(top, bar, hint);

    const tools = el('div', 'qd-tools');
    const q = el('input', 'qd-input', null, { type: 'search', placeholder: 'Buscar…', 'aria-label': 'Buscar Pokémon', autocomplete: 'off' });
    const lab = el('label', 'qd-only'); const cb = el('input', null, null, { type: 'checkbox' }); lab.append(cb, el('span', null, 'Só capturados'));
    tools.append(q, lab);
    const grid = el('div', 'qd-grid', null, { role: 'list' });
    q.addEventListener('input', () => { st.q = q.value.trim().toLowerCase(); render(); });
    cb.addEventListener('change', () => { st.only = cb.checked; render(); });
    rootEl.append(sum, tools, grid);

    function render() {
      const s = store.get(), dex = new Set(s.dex || []);
      count.textContent = dex.size + ' / ' + lines.length;
      fill.style.width = Math.round(100 * dex.size / Math.max(1, lines.length)) + '%';
      const frag = document.createDocumentFragment();
      lines.forEach((ln, i) => {
        const have = dex.has(i), active = s.line === i, pi = (s.party || []).findIndex(p => p.line === i);
        const ent = active ? { name: s.name, level: s.level } : (pi >= 0 ? s.party[pi] : null);
        const label = have ? (ent ? ent.name : species(ln)) : '???';
        if (st.q && label.toLowerCase().indexOf(st.q) < 0 && (!have || species(ln).toLowerCase().indexOf(st.q) < 0)) return;
        if (st.only && !have) return;
        const b = el('button', 'qd-cell' + (have ? '' : ' qd-miss') + (active ? ' qd-on' : ''), null, { type: 'button', role: 'listitem' });
        const lvl = ent ? ent.level : 1, stg = Math.min(ln.stages.length - 1, QL.stageFor(lvl, ln.stages.length, true));
        const fl = ln.stages[have ? stg : 0], th = pmdThumb(manifest, fl, 64);
        let img = th; if (!img) { img = el('img', null, null, { alt: '', loading: 'lazy', decoding: 'async' }); img.src = src(fl); }
        const slot = el('div', 'qd-slot'); slot.appendChild(img);
        b.append(slot, el('span', 'qd-name', label));
        if (ent) b.append(el('span', 'qd-lv', active ? 'ATIVO · Nv ' + ent.level : 'Nv ' + ent.level));
        b.setAttribute('aria-label', have ? label + (active ? ', ativo' : ', usar') + ', nível ' + (ent ? ent.level : 1) : 'Não capturado');
        if (have && !active && pi >= 0) b.addEventListener('click', () => {
          if (game && game.isBusy && game.isBusy()) return;
          try { store.swapTo(pi); } catch (e) { toast(e.message || 'Não foi possível trocar.', 'erro'); return; }
          if (game) game.refresh();
          toast('Agora você treina com ' + label + '!', 'ok');
        });
        frag.appendChild(b);
      });
      grid.textContent = ''; grid.appendChild(frag);
      if (!grid.firstChild) grid.appendChild(el('p', 'qd-empty', 'Nenhum Pokémon encontrado.'));
    }
    render();
    if (UI._dexUnsub) UI._dexUnsub();
    return (UI._dexUnsub = store.subscribe(render));
  }
  UI.Dex = { mount };
})(window);

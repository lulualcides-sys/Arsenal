/* Quest Notas — aba POKÉDEX / TIME. QuestUI.Dex.mount(rootEl, ctx): coleção de linhas capturadas e troca do pet ativo. */
(function (root) {
  'use strict';
  const UI = (root.QuestUI = root.QuestUI || {});
  function el(tag, cls, text, attrs) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); return e; }
  const src = f => ((root.QuestPaths && root.QuestPaths.creatures) || 'assets/creatures/') + f;
  const species = ln => String(ln.name || 'Pet').split(' › ')[0];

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
        const img = el('img', null, null, { alt: '', loading: 'lazy', decoding: 'async' }); img.src = src(ln.stages[have ? stg : 0]);
        b.append(img, el('span', 'qd-name', label));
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

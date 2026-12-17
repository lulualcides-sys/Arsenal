/* Quest Notas — aba Estante (coleção). QuestUI.Shelf.mount(rootEl, ctx) */
(function (root) {
  'use strict';
  const PAGE = 96; // células por "carregar mais" (< ~120)
  const CATS = { consumables: 'Consumíveis', potions: 'Poções', armours: 'Armaduras', books: 'Livros',
    openmon_item: 'Itens Openmon', weapons: 'Armas', chests: 'Baús' };
  const RAR_ORDER = ['common', 'rare', 'epic', 'legendary'];
  const FALLBACK_RARITY = { common: { color: '#c8d0e0', label: 'Comum' }, rare: { color: '#4fa3ff', label: 'Raro' },
    epic: { color: '#b06cff', label: 'Épico' }, legendary: { color: '#ffc83d', label: 'Lendário' } };

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function rar(r) { return (root.QuestAnim && root.QuestAnim.RARITY && root.QuestAnim.RARITY[r]) || FALLBACK_RARITY[r]; }
  function catLabel(c) { return CATS[c] || (c ? c.charAt(0).toUpperCase() + c.slice(1).replace(/_/g, ' ') : 'Outros'); }

  /** 'potions_potions_r3c1.png' -> 'Poção r3c1' (nome amigável a partir do arquivo). */
  function friendlyName(item) {
    let n = String(item.file || '').replace(/\.[a-z0-9]+$/i, '').toLowerCase();
    const cat = String(item.category || '');
    n = n.replace(new RegExp('^(' + cat + '_?)+'), '').replace(/^openmon_?/, '').replace(/[_-]+/g, ' ').trim();
    const pos = n.match(/r(\d+)c(\d+)/);
    const base = n.replace(/\br\d+c\d+\b/, '').replace(/\s+/g, ' ').trim();
    const label = catLabel(item.category).replace('Itens', 'Item').replace(/s$/, '');
    const FIX = { pp: 'PP', hp: 'HP', exp: 'EXP', poke: 'Poké', 'sp atk': 'Sp. Atk', 'sp def': 'Sp. Def', kings: "King's", x: 'X', y: 'Y', s: 'P', m: 'M', l: 'G', xl: 'GG' };
    const nm = base ? base.split(' ').map(w => FIX[w] || (w.charAt(0).toUpperCase() + w.slice(1))).join(' ').replace('Sp. Atk', 'Sp. Atk') : label;
    return pos ? nm + ' #' + pos[1] + '-' + pos[2] : nm;
  }

  function mount(rootEl, ctx) {
    const store = ctx.store, items = (ctx.manifest && ctx.manifest.items) || [];
    const st = { cat: 'all', rar: 'all', missing: true, shown: PAGE };
    rootEl.textContent = '';
    rootEl.classList.add('qs-root');

    const summary = el('section', 'qs-summary');
    const filters = el('section', 'qs-filters');
    const grid = el('div', 'qs-grid'); grid.setAttribute('role', 'list');
    const empty = el('p', 'qs-empty');
    const more = el('button', 'qs-more'); more.type = 'button';
    const dlg = el('dialog', 'qs-detail');

    const selCat = el('select', 'qs-select'); selCat.setAttribute('aria-label', 'Filtrar por categoria');
    const o0 = el('option', null, 'Todas as categorias'); o0.value = 'all'; selCat.appendChild(o0);
    Array.from(new Set(items.map(i => i.category))).sort().forEach(c => {
      const o = el('option', null, catLabel(c)); o.value = c; selCat.appendChild(o);
    });
    const rarRow = el('div', 'qs-chips'); rarRow.setAttribute('role', 'group'); rarRow.setAttribute('aria-label', 'Filtrar por raridade');
    const rarBtns = {};
    ['all'].concat(RAR_ORDER).forEach(r => {
      const b = el('button', 'qs-chip', r === 'all' ? 'Todas' : rar(r).label); b.type = 'button';
      if (r !== 'all') b.style.setProperty('--qs-c', rar(r).color);
      b.addEventListener('click', () => { st.rar = r; st.shown = PAGE; render(); });
      rarBtns[r] = b; rarRow.appendChild(b);
    });
    const togWrap = el('label', 'qs-toggle');
    const tog = el('input'); tog.type = 'checkbox'; tog.checked = st.missing;
    togWrap.append(tog, el('span', null, 'Mostrar faltantes'));
    selCat.addEventListener('change', () => { st.cat = selCat.value; st.shown = PAGE; render(); });
    tog.addEventListener('change', () => { st.missing = tog.checked; st.shown = PAGE; render(); });
    more.addEventListener('click', () => { st.shown += PAGE; render(true); });
    filters.append(selCat, rarRow, togWrap);
    rootEl.append(summary, filters, grid, empty, more, dlg);

    function renderSummary(owned) {
      summary.textContent = '';
      const s = store.stats(), b = store.bonus();
      const pct = Math.round((b || 0) * 1000) / 10;
      const top = el('div', 'qs-top');
      top.append(el('strong', 'qs-count', s.owned + ' / ' + s.total), el('span', 'qs-sub', 'itens únicos'),
        el('span', 'qs-bonus', 'Bônus de XP +' + pct + '%'));
      const bar = el('div', 'qs-bar'); const fill = el('div', 'qs-fill');
      fill.style.width = (s.total ? s.owned / s.total * 100 : 0) + '%'; bar.appendChild(fill);
      const row = el('div', 'qs-rars');
      RAR_ORDER.forEach(r => {
        const x = (s.byRarity && s.byRarity[r]) || { have: 0, total: 0 };
        const c = el('span', 'qs-rar', rar(r).label + ' ' + x.have + '/' + x.total);
        c.style.setProperty('--qs-c', rar(r).color); row.appendChild(c);
      });
      summary.append(top, bar, row);
    }

    function cell(it, qty) {
      const b = el('button', 'qs-cell' + (qty ? '' : ' qs-missing')); b.type = 'button'; b.setAttribute('role', 'listitem');
      b.style.setProperty('--qs-c', rar(it.rarity).color);
      b.dataset.rarity = it.rarity;
      b.setAttribute('aria-label', qty ? friendlyName(it) + ', ' + rar(it.rarity).label + ', x' + qty : 'Item não descoberto, ' + rar(it.rarity).label);
      const img = el('img'); img.loading = 'lazy'; img.decoding = 'async'; img.alt = ''; img.src = ((window.QuestPaths && window.QuestPaths.items) || 'assets/items/') + it.file;
      b.appendChild(img);
      b.appendChild(el('span', 'qs-name', qty ? friendlyName(it) : '???'));
      if (qty > 1) b.appendChild(el('span', 'qs-qty', 'x' + qty));
      b.addEventListener('click', () => openDetail(it, qty));
      return b;
    }

    function openDetail(it, qty) {
      dlg.textContent = '';
      dlg.style.setProperty('--qs-c', rar(it.rarity).color);
      const img = el('img', 'qs-big' + (qty ? '' : ' qs-missing')); img.alt = ''; img.src = ((window.QuestPaths && window.QuestPaths.items) || 'assets/items/') + it.file;
      const h = el('h3', null, qty ? friendlyName(it) : '???');
      const dl = el('dl', 'qs-dl');
      [['Raridade', rar(it.rarity).label], ['Categoria', catLabel(it.category)],
        ['Quantidade', qty ? String(qty) : 'Ainda não encontrado'], ['Arquivo', it.file]].forEach(p => {
        dl.append(el('dt', null, p[0]), el('dd', null, p[1]));
      });
      const close = el('button', 'qs-close', 'Fechar'); close.type = 'button';
      close.addEventListener('click', () => dlg.close ? dlg.close() : dlg.removeAttribute('open'));
      dlg.append(img, h, dl, close);
      if (dlg.showModal) { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute('open', '');
      close.focus();
    }
    dlg.addEventListener('click', e => { if (e.target === dlg && dlg.close) dlg.close(); });

    function render(keepScroll) {
      const owned = store.get().owned || {};
      renderSummary(owned);
      Object.keys(rarBtns).forEach(r => { const on = st.rar === r; rarBtns[r].classList.toggle('qs-on', on); rarBtns[r].setAttribute('aria-pressed', on); });
      const list0 = items.filter(i => (st.cat === 'all' || i.category === st.cat) && (st.rar === 'all' || i.rarity === st.rar) &&
        (st.missing || owned[i.file] > 0));
      const list = list0.slice().sort((a, b) => ((owned[b.file] > 0) - (owned[a.file] > 0)));
      const slice = list.slice(0, st.shown);
      const frag = document.createDocumentFragment();
      slice.forEach(i => frag.appendChild(cell(i, owned[i.file] | 0)));
      grid.textContent = ''; grid.appendChild(frag);
      empty.textContent = list.length ? '' : (Object.keys(owned).length ? 'Nenhum item neste filtro.' : 'Sua estante está vazia. Conclua tarefas para ganhar itens!');
      empty.hidden = !!list.length;
      const rest = list.length - slice.length;
      more.hidden = rest <= 0;
      more.textContent = 'Carregar mais (' + rest + ' restantes)';
    }
    render();
    if (root.QuestUI._shelfUnsub) root.QuestUI._shelfUnsub();
    return (root.QuestUI._shelfUnsub = store.subscribe(() => render()));
  }

  root.QuestUI = root.QuestUI || {};
  root.QuestUI.Shelf = { mount, friendlyName };
})(typeof window !== 'undefined' ? window : globalThis);

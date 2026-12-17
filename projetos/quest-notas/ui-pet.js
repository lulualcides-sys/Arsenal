/* Quest Notas — aba PET/CONFIG. QuestUI.Pet.mount(root, ctx) e showStarterPicker(onPick). */
(function (root) {
  'use strict';
  const QL = root.QuestLogic;
  const UI = (root.QuestUI = root.QuestUI || {});
  let cached = null; // último ctx montado (usado pelo picker)

  function el(tag, cls, text, attrs) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function creatureSrc(file) { return ((window.QuestPaths && window.QuestPaths.creatures) || 'assets/creatures/') + file; }
  function sprite(file, alt, cls) {
    const i = el('img', cls || 'qp-sprite', null, { alt: alt || '', width: 64, height: 64, draggable: 'false' });
    i.loading = 'lazy'; i.decoding = 'async'; i.src = creatureSrc(file);
    return i;
  }

  function mount(rootEl, ctx) {
    cached = ctx;
    const { store, manifest, toast } = ctx;
    const say = (m, t) => { try { toast && toast(m, t); } catch (e) {} };
    const sfx = ctx.sfx || root.QuestSfx;
    rootEl.classList.add('qp-root');
    rootEl.textContent = '';

    // --- cartão do pet ---
    const card = el('section', 'qp-card', null, { 'aria-label': 'Seu pet' });
    const spriteBox = el('div', 'qp-sprite-box');
    const info = el('div', 'qp-info');
    const nameLabel = el('label', 'qp-label', 'Nome do pet', { for: 'qp-name' });
    const nameRow = el('div', 'qp-name-row');
    const nameIn = el('input', 'qp-input', null, { id: 'qp-name', type: 'text', maxlength: '20', autocomplete: 'off', 'aria-label': 'Nome do pet' });
    const nameBtn = el('button', 'qp-btn', 'Salvar', { type: 'button', 'aria-label': 'Salvar nome do pet' });
    nameRow.append(nameIn, nameBtn);
    const meta = el('p', 'qp-meta');
    const bar = el('div', 'qp-bar', null, { role: 'progressbar', 'aria-label': 'XP do nível', 'aria-valuemin': '0' });
    const fill = el('div', 'qp-bar-fill');
    bar.append(fill);
    info.append(nameLabel, nameRow, meta, bar);
    card.append(spriteBox, info);

    function saveName() {
      try { store.rename(nameIn.value.trim()); say('Nome salvo!'); }
      catch (e) { say('Nome inválido: use de 1 a 20 caracteres.', 'erro'); }
    }
    nameBtn.addEventListener('click', saveName);
    nameIn.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); saveName(); } });

    // --- fundos ---
    const bgSec = el('section', 'qp-sec', null, { 'aria-label': 'Fundo do cenário' });
    bgSec.append(el('h2', 'qp-h', 'Cenário'));
    const bgList = el('div', 'qp-bgs', null, { role: 'radiogroup', 'aria-label': 'Fundo' });
    bgSec.append(bgList);

    // --- ajustes ---
    const setSec = el('section', 'qp-sec', null, { 'aria-label': 'Ajustes' });
    setSec.append(el('h2', 'qp-h', 'Ajustes'));
    const muteBtn = el('button', 'qp-btn qp-wide', '', { type: 'button', role: 'switch' });
    muteBtn.addEventListener('click', () => {
      if (!sfx || !sfx.setMuted) return;
      sfx.setMuted(!sfx.isMuted());
      paintMute();
    });
    function paintMute() {
      const m = !!(sfx && sfx.isMuted && sfx.isMuted());
      muteBtn.textContent = m ? 'Som: desligado' : 'Som: ligado';
      muteBtn.setAttribute('aria-checked', String(!m));
      muteBtn.setAttribute('aria-label', 'Som ' + (m ? 'desligado' : 'ligado') + ', tocar para alternar');
    }
    const exp = el('button', 'qp-btn qp-wide', 'Exportar progresso (.json)', { type: 'button' });
    const impLabel = el('label', 'qp-btn qp-wide qp-file', 'Importar progresso');
    const impIn = el('input', 'qp-hidden', null, { type: 'file', accept: '.json,application/json', 'aria-label': 'Importar progresso de arquivo .json' });
    impLabel.append(impIn);
    const msg = el('p', 'qp-msg', '', { role: 'status', 'aria-live': 'polite' });
    const danger = el('div', 'qp-danger');
    const del = el('button', 'qp-btn qp-wide qp-bad', 'Apagar tudo', { type: 'button' });
    const confirmBox = el('div', 'qp-confirm', null, { hidden: '' });
    danger.append(del, confirmBox);
    setSec.append(muteBtn, exp, impLabel, msg, danger);

    exp.addEventListener('click', () => {
      try {
        const blob = new Blob([store.exportJSON()], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        const d = new Date();
        const p = n => String(n).padStart(2, '0');
        a.download = 'quest-notas-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '.json';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        msg.textContent = 'Arquivo exportado.';
      } catch (e) { msg.textContent = 'Não foi possível exportar.'; }
    });

    impIn.addEventListener('change', () => {
      const f = impIn.files && impIn.files[0];
      if (!f) return;
      if (f.size > 5 * 1024 * 1024) { msg.textContent = 'Arquivo grande demais (máx. 5 MB).'; impIn.value = ''; return; }
      const r = new FileReader();
      r.onerror = () => { msg.textContent = 'Não consegui ler o arquivo.'; };
      r.onload = () => {
        let res;
        try { res = store.importJSON(String(r.result)); } catch (e) { res = { ok: false, error: 'erro inesperado' }; }
        if (res && res.ok) { msg.textContent = 'Progresso importado!'; say('Progresso importado!'); }
        else msg.textContent = 'Importação falhou: ' + ((res && res.error) || 'arquivo inválido') + '. Seu progresso atual foi mantido.';
      };
      r.readAsText(f);
      impIn.value = '';
    });

    // confirmação dupla: 1) "Apagar tudo" 2) digitar/confirmar
    function closeConfirm() { confirmBox.hidden = true; confirmBox.textContent = ''; del.focus(); }
    del.addEventListener('click', () => {
      confirmBox.hidden = false; confirmBox.textContent = '';
      const t = el('p', 'qp-warn', 'Isso apaga pet, tarefas e coleção. Não dá para desfazer. Tem certeza?');
      const row = el('div', 'qp-row');
      const no = el('button', 'qp-btn', 'Cancelar', { type: 'button' });
      const yes = el('button', 'qp-btn qp-bad', 'Sim, continuar', { type: 'button' });
      row.append(no, yes); confirmBox.append(t, row);
      no.addEventListener('click', closeConfirm);
      yes.addEventListener('click', () => {
        confirmBox.textContent = '';
        const t2 = el('p', 'qp-warn', 'Última chance: apagar TUDO agora?');
        const row2 = el('div', 'qp-row');
        const no2 = el('button', 'qp-btn', 'Não, voltar', { type: 'button' });
        const yes2 = el('button', 'qp-btn qp-bad', 'Apagar definitivamente', { type: 'button' });
        row2.append(no2, yes2); confirmBox.append(t2, row2);
        no2.addEventListener('click', closeConfirm);
        yes2.addEventListener('click', () => { store.reset(); confirmBox.hidden = true; confirmBox.textContent = ''; msg.textContent = 'Tudo apagado.'; });
        no2.focus();
      });
      no.focus();
    });

    rootEl.append(card, bgSec, setSec);

    function render() {
      const s = store.get();
      const line = s.line == null ? null : manifest.creatures.lines[s.line];
      const stage = line ? QL.stageFor(s.level, line.stages.length, s.hatched) : -1;
      spriteBox.textContent = '';
      if (line && stage >= 0) spriteBox.append(sprite(line.stages[stage], (s.name || 'Pet') + ', estágio ' + (stage + 1)));
      else if (line) { const i = sprite(line.stages[0], 'Ovo ainda não chocou', 'qp-sprite qp-egg'); spriteBox.append(i); }
      else spriteBox.append(el('span', 'qp-noline', '?', { 'aria-label': 'Nenhum pet escolhido' }));
      if (document.activeElement !== nameIn) nameIn.value = s.name || '';
      const need = QL.xpToNext(s.level);
      const stageTxt = stage < 0 ? 'Ovo' : 'Estágio ' + (stage + 1);
      meta.textContent = 'Nível ' + s.level + ' · ' + stageTxt + ' · ' + s.xp + '/' + need + ' XP';
      bar.setAttribute('aria-valuemax', String(need)); bar.setAttribute('aria-valuenow', String(s.xp));
      fill.style.width = Math.max(0, Math.min(100, (s.xp / need) * 100)) + '%';

      const focusId = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.bg : null;
      bgList.textContent = '';
      QL.BACKGROUNDS.forEach(b => {
        const locked = s.level < b.lvl, sel = s.bg === b.id;
        const btn = el('button', 'qp-bg' + (sel ? ' qp-sel' : '') + (locked ? ' qp-locked' : ''), null,
          { type: 'button', role: 'radio', 'aria-checked': String(sel), 'data-bg': b.id,
            'aria-label': b.name + (locked ? ', bloqueado, requer nível ' + b.lvl : sel ? ', selecionado' : '') });
        if (locked) btn.setAttribute('aria-disabled', 'true');
        const th = el('span', 'qp-bg-th'); th.style.backgroundImage = 'url("assets/backgrounds/' + b.file + '")';
        btn.append(th, el('span', 'qp-bg-n', b.name), el('span', 'qp-bg-s', locked ? 'Nível ' + b.lvl : sel ? 'Em uso' : 'Usar'));
        btn.addEventListener('click', () => {
          if (locked) { say('Desbloqueia no nível ' + b.lvl + '.'); return; }
          try { store.setBg(b.id); } catch (e) { say('Não foi possível trocar o fundo.', 'erro'); }
        });
        bgList.append(btn);
        if (focusId === b.id) setTimeout(() => btn.focus(), 0);
      });
      paintMute();
    }
    render();
    if (UI._petUnsub) UI._petUnsub();
    return (UI._petUnsub = store.subscribe(render));
  }

  function showStarterPicker(onPick) {
    const c = cached || {};
    const store = c.store || root.QuestStore;
    const manifest = c.manifest || root.__questManifest;
    const old = document.getElementById('qp-starter'); if (old) old.remove();
    const dlg = document.createElement('dialog');
    dlg.id = 'qp-starter'; dlg.className = 'qp-dialog';
    dlg.setAttribute('aria-labelledby', 'qp-starter-t');
    const h = el('h2', 'qp-h', 'Escolha seu companheiro', { id: 'qp-starter-t' });
    const p = el('p', 'qp-meta', 'Ele vai chocar e evoluir conforme você cumpre tarefas.');
    const grid = el('div', 'qp-grid', null, { role: 'group', 'aria-label': 'Companheiros' });
    let picked = false;
    manifest.creatures.lines.forEach((ln, i) => {
      const b = el('button', 'qp-pick', null, { type: 'button', 'aria-label': 'Escolher ' + (ln.name || ('companheiro ' + (i + 1))) });
      b.dataset.n = (ln.name || '').toLowerCase();
      b.append((UI.pmdThumb && UI.pmdThumb(manifest, ln.stages[ln.stages.length - 1], 64)) || sprite(ln.stages[ln.stages.length - 1], ''), el('span', 'qp-pick-n', ln.name || ('Nº ' + (i + 1))));
      b.addEventListener('click', () => {
        if (picked) return;
        try { store.chooseLine(i); } catch (e) { return; }
        picked = true; dlg.close(); dlg.remove();
        if (onPick) onPick(i);
      });
      grid.append(b);
    });
    const q = el('input', 'qp-input', null, { type: 'search', placeholder: 'Buscar Pokémon…', 'aria-label': 'Buscar Pokémon', autocomplete: 'off' });
    q.addEventListener('input', () => { const t = q.value.trim().toLowerCase(); grid.querySelectorAll('.qp-pick').forEach(b => { b.hidden = !!t && b.dataset.n.indexOf(t) < 0; }); });
    dlg.append(h, p, q, grid);
    // obrigatório: Esc não fecha sem escolher
    dlg.addEventListener('cancel', ev => ev.preventDefault());
    // prende o foco dentro do diálogo
    dlg.addEventListener('keydown', ev => {
      if (ev.key !== 'Tab') return;
      const f = dlg.querySelectorAll('button'); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    });
    document.body.append(dlg);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    const f0 = grid.querySelector('button'); if (f0) f0.focus();
    return dlg;
  }

  UI.Pet = { mount, showStarterPicker };
})(typeof window !== 'undefined' ? window : globalThis);

/* Quest Notas — aba MISSÕES. QuestUI.Tasks.mount(rootEl, ctx) */
(function (root) {
  'use strict';
  const QuestUI = root.QuestUI = root.QuestUI || {};
  const L = root.QuestLogic;
  const DAY = L.DAY;

  function el(tag, cls, text, attrs) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  function mount(rootEl, ctx) {
    const store = ctx.store, game = ctx.game;
    const toast = ctx.toast || function () {};
    const sfx = ctx.sfx || root.QuestSfx || { play() {} };
    const play = n => { try { sfx.play && sfx.play(n); } catch (e) {} };
    const state = { days: 3, diff: 'easy', manual: false, doneOpen: false, confirmId: null, busy: false };
    let confirmTimer = null;

    rootEl.textContent = '';
    rootEl.classList.add('qt-root');

    // ----- formulário -----
    const form = el('form', 'qt-form', null, { 'aria-label': 'Nova missão', novalidate: '' });
    const input = el('input', 'qt-input', null, { type: 'text', maxlength: '300', placeholder: 'Nova missão…', 'aria-label': 'Texto da missão', autocomplete: 'off', enterkeyhint: 'done' });
    const row = el('div', 'qt-row');
    const stepper = el('div', 'qt-stepper', null, { role: 'group', 'aria-label': 'Prazo em dias' });
    const minus = el('button', 'qt-btn qt-step', '−', { type: 'button', 'aria-label': 'Diminuir prazo' });
    const daysOut = el('span', 'qt-days', '', { 'aria-live': 'polite' });
    const plus = el('button', 'qt-btn qt-step', '+', { type: 'button', 'aria-label': 'Aumentar prazo' });
    stepper.append(minus, daysOut, plus);
    const chip = el('button', 'qt-chip', '', { type: 'button' });
    const add = el('button', 'qt-btn qt-add', 'Criar', { type: 'submit' });
    row.append(stepper, chip, add);
    const hint = el('p', 'qt-hint', 'Dificuldade errada? Toque para corrigir — o app aprende com você.');
    form.append(input, row, hint);

    const activeBox = el('section', 'qt-section', null, { 'aria-label': 'Missões ativas' });
    const doneBox = el('section', 'qt-section qt-done-sec', null, { 'aria-label': 'Concluídas' });
    rootEl.append(form, activeBox, doneBox);

    function isBusy() { return state.busy || (game && game.isBusy && game.isBusy()); }

    function renderForm() {
      daysOut.textContent = state.days + (state.days === 1 ? ' dia' : ' dias');
      const d = L.DIFF[state.diff];
      chip.className = 'qt-chip qt-' + d.cls;
      chip.textContent = d.label + (state.manual ? '' : ' · auto');
      chip.setAttribute('aria-label', 'Dificuldade ' + d.label + (state.manual ? ', manual' : ', automática') + '. Toque para trocar.');
      minus.disabled = state.days <= 1;
      plus.disabled = state.days >= 30;
      add.disabled = !!isBusy();
    }

    function autoDiff() { if (!state.manual) state.diff = store.suggest ? store.suggest(input.value, state.days) : L.estimateDifficulty(input.value, state.days); }
    input.addEventListener('input', () => {
      autoDiff(); renderForm();
    });
    minus.addEventListener('click', () => { if (state.days > 1) { state.days--; play('tap'); autoDiff(); renderForm(); } });
    plus.addEventListener('click', () => { if (state.days < 30) { state.days++; play('tap'); autoDiff(); renderForm(); } });
    chip.addEventListener('click', () => {
      state.diff = L.ORDER[(L.ORDER.indexOf(state.diff) + 1) % 4];
      state.manual = true; play('tap'); renderForm();
    });
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      if (isBusy()) return;
      const text = input.value.trim();
      if (!text) { toast('Escreva a missão primeiro.', 'erro'); play('error'); input.focus(); return; }
      try {
        store.addTask(text, state.days, state.diff, state.manual);
        input.value = ''; state.manual = false; state.diff = 'easy';
        play('add'); toast('Missão criada!', 'ok');
      } catch (e) { play('error'); toast(e.message || 'Não foi possível criar.', 'erro'); }
      renderForm();
    });

    // ----- lista -----
    function remaining(t, now) { return Math.ceil((t.createdAt + t.days * DAY - now) / DAY); }

    function dueLabel(t, now) {
      const r = remaining(t, now);
      if (r < 0) return { txt: 'Atrasada ' + (-r) + 'd', late: true };
      if (r === 0) return { txt: 'Vence hoje', late: false };
      return { txt: r + (r === 1 ? ' dia' : ' dias'), late: false };
    }

    /** Lembrete: .ics com alarme às 9h do dia do prazo — o app do calendário do celular é quem notifica (PWA não notifica fechado). */
    function downloadIcs(t) {
      const p2 = n => String(n).padStart(2, '0'), due = new Date(t.createdAt + t.days * DAY); due.setHours(9, 0, 0, 0);
      const fmt = d => d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + 'T' + p2(d.getHours()) + p2(d.getMinutes()) + '00';
      const end = new Date(due.getTime() + 30 * 60000), esc = s => String(s).replace(/[\\;,]/g, m => '\\' + m).replace(/\r?\n/g, ' ');
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Quest Notas//PT', 'BEGIN:VEVENT', 'UID:' + t.id + '@quest-notas', 'DTSTAMP:' + fmt(new Date()),
        'DTSTART:' + fmt(due), 'DTEND:' + fmt(end), 'SUMMARY:' + esc('Quest: ' + t.text), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(t.text), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'lembrete-quest.ics';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }

    function taskCard(t, now, bonus) {
      const busy = isBusy();
      const li = el('li', 'qt-card');
      const due = dueLabel(t, now);
      const d = L.DIFF[t.diff];
      const xp = Math.round(d.xp * L.decayFactor(t.createdAt, t.days, now) * (1 + bonus));

      const ok = el('button', 'qt-btn qt-ok', '✔', { type: 'button', 'aria-label': 'Concluir: ' + t.text });
      ok.disabled = busy;
      ok.addEventListener('click', () => complete(t.id));

      const body = el('div', 'qt-body');
      body.append(el('p', 'qt-text', t.text));
      const meta = el('div', 'qt-meta');
      const dc = el('button', 'qt-chip qt-small qt-' + d.cls, d.label, { type: 'button', 'aria-label': 'Dificuldade ' + d.label + '. Toque para trocar.' });
      dc.addEventListener('click', () => {
        const next = L.ORDER[(L.ORDER.indexOf(t.diff) + 1) % 4];
        try { store.setTaskDiff(t.id, next); play('tap'); } catch (e) { toast(e.message, 'erro'); }
      });
      meta.append(dc, el('span', 'qt-due' + (due.late ? ' qt-late' : ''), due.txt), el('span', 'qt-xp', '~' + xp + ' XP'));
      body.append(meta);

      const confirming = state.confirmId === t.id;
      const del = el('button', 'qt-btn qt-del' + (confirming ? ' qt-confirm' : ''), confirming ? 'Excluir?' : '🗑',
        { type: 'button', 'aria-label': confirming ? 'Confirmar exclusão' : 'Excluir: ' + t.text });
      del.disabled = busy;
      del.addEventListener('click', () => {
        if (state.confirmId === t.id) {
          clearTimeout(confirmTimer); state.confirmId = null;
          try { store.deleteTask(t.id); play('delete'); } catch (e) { toast(e.message, 'erro'); }
          renderLists();
        } else {
          state.confirmId = t.id; clearTimeout(confirmTimer);
          confirmTimer = setTimeout(() => { state.confirmId = null; renderLists(); }, 4000);
          renderLists();
        }
      });
      const bell = el('button', 'qt-btn qt-del qt-bell', '🔔', { type: 'button', 'aria-label': 'Lembrete no calendário: ' + t.text, title: 'Criar lembrete no calendário' });
      bell.addEventListener('click', () => { try { downloadIcs(t); toast('Abra o arquivo para salvar no seu calendário (alerta às 9h do prazo).'); } catch (e) { toast('Não foi possível criar o lembrete.', 'erro'); } });
      li.append(ok, body, bell, del);
      return li;
    }

    function renderLists() {
      const s = store.get(), now = Date.now();
      const bonus = (store.bonus && store.bonus()) || 0;
      const active = s.tasks.filter(t => t.doneAt == null)
        .sort((a, b) => (a.createdAt + a.days * DAY) - (b.createdAt + b.days * DAY));
      activeBox.textContent = '';
      activeBox.append(el('h2', 'qt-h', 'Missões (' + active.length + ')'));
      if (!active.length) {
        const e = el('div', 'qt-empty');
        e.append(el('div', 'qt-empty-ico', '🥚', { 'aria-hidden': 'true' }),
          el('p', 'qt-empty-t', 'Nenhuma missão ativa.'),
          el('p', 'qt-empty-s', 'Crie uma acima e ganhe XP para o seu pet!'));
        activeBox.append(e);
      } else {
        const ul = el('ul', 'qt-list');
        active.forEach(t => ul.append(taskCard(t, now, bonus)));
        activeBox.append(ul);
      }

      const done = s.tasks.filter(t => t.doneAt != null).sort((a, b) => b.doneAt - a.doneAt).slice(0, 20);
      doneBox.textContent = '';
      if (done.length) {
        const tg = el('button', 'qt-toggle', (state.doneOpen ? '▼ ' : '▶ ') + 'Concluídas (' + done.length + ')',
          { type: 'button', 'aria-expanded': String(state.doneOpen) });
        tg.addEventListener('click', () => { state.doneOpen = !state.doneOpen; renderLists(); });
        doneBox.append(tg);
        if (state.doneOpen) {
          const ul = el('ul', 'qt-list');
          done.forEach(t => {
            const li = el('li', 'qt-card qt-done');
            const b = el('div', 'qt-body');
            b.append(el('p', 'qt-text', t.text));
            const m = el('div', 'qt-meta');
            m.append(el('span', 'qt-chip qt-small qt-' + L.DIFF[t.diff].cls, L.DIFF[t.diff].label),
              el('span', 'qt-xp', '+' + (t.xpGained || 0) + ' XP'));
            b.append(m);
            li.append(el('span', 'qt-check', '✔', { 'aria-hidden': 'true' }), b);
            ul.append(li);
          });
          doneBox.append(ul);
        }
      }
      renderForm();
    }

    async function complete(id) {
      if (isBusy()) return;
      const tk = (store.get().tasks || []).find(x => x.id === id);
      if (tk && !tk.doneAt && Date.now() - tk.createdAt < 60000) { toast('Calma! Espere ' + Math.ceil((60000 - (Date.now() - tk.createdAt)) / 1000) + 's para concluir e ganhar XP.', 'aviso'); return; }
      let res;
      try { res = store.completeTask(id); } catch (e) { toast(e.message || 'Erro ao concluir.', 'erro'); return; }
      const r = res.award && res.award.reason;
      if (r === 'rapido') toast('Calma! Espere 1 minuto para ganhar XP.', 'aviso');
      else if (r === 'teto') toast('Limite diário de XP atingido. Volte amanhã!', 'aviso');
      else if (res.award && res.award.overflow) toast('Passou de 300 XP hoje: o excedente rende 25% e sem item.', 'aviso');
      if (res.hatched) toast('O ovo chocou! 🐣');
      if (res.encounter) { const mf = (ctx && ctx.manifest) || {}, ln = mf.creatures && mf.creatures.lines[res.encounter.line], nm = ln ? String(ln.name).split(' › ')[0] : 'Pokémon'; toast(res.encounter.caught ? nm + ' capturado! Veja na Pokédex.' : nm + ' escapou…', res.encounter.caught ? 'ok' : 'aviso'); }
      state.busy = true; renderLists();
      try { if (game && game.play) await game.play(res); } catch (e) { /* animação não deve travar a UI */ }
      state.busy = false; renderLists();
    }

    store.subscribe(renderLists);
    const tick = setInterval(() => { if (document.contains(rootEl) && !document.hidden) renderLists(); }, 60000);
    rootEl.addEventListener('qt-destroy', () => clearInterval(tick));
    renderLists();
  }

  QuestUI.Tasks = { mount };
})(typeof window !== 'undefined' ? window : globalThis);

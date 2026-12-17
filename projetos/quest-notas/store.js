/* Quest Notas — estado persistido (QuestStore). Navegador (global) e Node (module.exports). */
(function (root) {
  'use strict';
  const L = root.QuestLogic || (typeof require !== 'undefined' ? require('./logic.js') : null);
  let KEY = 'quest-notas-v1', KEY_BAD = 'quest-notas-v1-corrompido';
  const MAX_IMPORT = 2000000, MAX_TASKS = 2000, MAX_QTY = 1000000, MAX_LEVEL = 999, MAX_COUNT = 100000000;
  const MAX_TS = 8.64e15, DIFFS = ['easy', 'medium', 'hard', 'epic'], RARS = ['common', 'rare', 'epic', 'legendary'];
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const isObj = o => o !== null && typeof o === 'object' && !Array.isArray(o);
  const isInt = (n, a, b) => typeof n === 'number' && Number.isInteger(n) && n >= a && n <= b;

  let M = null, items = [], itemFiles = null, S = null, rng = Math.random, now = Date.now, storage = null;
  let snap = null; const subs = new Set();

  function memStorage() { const m = new Map(); return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, String(v)); }, removeItem: k => { m.delete(k); } }; }
  function hasForbidden(v, depth) {
    if (depth > 20) return true;
    if (Array.isArray(v)) return v.some(x => hasForbidden(x, depth + 1));
    if (isObj(v)) return Object.keys(v).some(k => k === '__proto__' || k === 'constructor' || k === 'prototype' || hasForbidden(v[k], depth + 1));
    return false;
  }
  function freshState() {
    return { v: 1, line: null, name: 'Pet', hatched: false, level: 1, xp: 0, tasks: [], owned: {}, pity: { rare: 0, epic: 0 }, party: [], dex: [], misses: 0,
      daily: { date: '', xp: 0, drops: 0, enc: 0 }, bg: 'Forest', totalDone: 0, createdAt: now() };
  }
  function lines() { return (M && M.creatures && M.creatures.lines) || []; }

  /** Valida e reconstrói (sanitiza) um estado. Retorna {ok,state}|{ok:false,error}. */
  function validate(o) {
    const bad = e => ({ ok: false, error: e });
    if (!isObj(o)) return bad('Formato inválido.');
    if (hasForbidden(o, 0)) return bad('Chave proibida no arquivo.');
    if (o.v !== 1) return bad('Versão não suportada.');
    const s = {};
    s.v = 1;
    if (o.line === null) s.line = null;
    else if (isInt(o.line, 0, lines().length - 1)) s.line = o.line; else return bad('Linha inválida.');
    if (typeof o.name !== 'string' || !o.name.trim() || o.name.trim().length > 20) return bad('Nome inválido.');
    s.name = o.name.trim();
    if (typeof o.hatched !== 'boolean') return bad('hatched inválido.');
    if (o.hatched && s.line === null) return bad('Pet chocado sem linha.');
    s.hatched = o.hatched;
    if (!isInt(o.level, 1, MAX_LEVEL)) return bad('Nível inválido.');
    s.level = o.level;
    if (!isInt(o.xp, 0, L.xpToNext(s.level) - 1)) return bad('XP inválido.');
    s.xp = o.xp;
    if (!Array.isArray(o.tasks) || o.tasks.length > MAX_TASKS) return bad('Tarefas inválidas.');
    const ids = new Set(); s.tasks = [];
    for (const t of o.tasks) {
      if (!isObj(t)) return bad('Tarefa inválida.');
      if (typeof t.id !== 'string' || !t.id || t.id.length > 64 || ids.has(t.id)) return bad('Id de tarefa inválido.');
      if (typeof t.text !== 'string' || !t.text.trim() || t.text.length > 300) return bad('Texto de tarefa inválido.');
      if (!isInt(t.days, 1, 60)) return bad('Prazo inválido.');
      if (DIFFS.indexOf(t.diff) < 0) return bad('Dificuldade inválida.');
      if (!isInt(t.createdAt, 0, MAX_TS)) return bad('createdAt inválido.');
      if (t.doneAt !== null && !isInt(t.doneAt, 0, MAX_TS)) return bad('doneAt inválido.');
      if (t.xpGained !== null && !isInt(t.xpGained, 0, 100000)) return bad('xpGained inválido.');
      ids.add(t.id);
      s.tasks.push({ id: t.id, text: t.text.trim(), days: t.days, diff: t.diff, manual: t.manual === true, createdAt: t.createdAt, doneAt: t.doneAt, xpGained: t.xpGained });
    }
    if (!isObj(o.owned)) return bad('Coleção inválida.');
    s.owned = {};
    for (const k of Object.keys(o.owned)) {
      if (!itemFiles.has(k)) return bad('Item desconhecido na coleção.');
      if (!isInt(o.owned[k], 1, MAX_QTY)) return bad('Quantidade inválida.');
      s.owned[k] = o.owned[k];
    }
    if (!isObj(o.pity) || !isInt(o.pity.rare, 0, 1000) || !isInt(o.pity.epic, 0, 1000)) return bad('Pity inválido.');
    s.pity = { rare: o.pity.rare, epic: o.pity.epic };
    if (!isObj(o.daily) || typeof o.daily.date !== 'string' || o.daily.date.length > 16 || !isInt(o.daily.xp, 0, L.DAILY_SOFT_MAX) || (o.daily.drops !== undefined && !isInt(o.daily.drops, 0, 1000)) || (o.daily.enc !== undefined && !isInt(o.daily.enc, 0, 1000))) return bad('Diário inválido.');
    s.daily = { date: o.daily.date, xp: o.daily.xp, drops: o.daily.drops || 0, enc: o.daily.enc || 0 };
    // time (reservas) e Pokédex; saves antigos não têm esses campos
    const nl = lines().length;
    s.party = [];
    if (o.party !== undefined) {
      if (!Array.isArray(o.party) || o.party.length > nl) return bad('Time inválido.');
      const seen = new Set(s.line === null ? [] : [s.line]);
      for (const p of o.party) {
        if (!isObj(p) || !isInt(p.line, 0, nl - 1) || seen.has(p.line)) return bad('Pet do time inválido.');
        if (typeof p.name !== 'string' || !p.name.trim() || p.name.trim().length > 20) return bad('Nome do pet do time inválido.');
        if (!isInt(p.level, 1, MAX_LEVEL) || !isInt(p.xp, 0, L.xpToNext(p.level) - 1)) return bad('Nível do pet do time inválido.');
        seen.add(p.line); s.party.push({ line: p.line, name: p.name.trim(), level: p.level, xp: p.xp });
      }
    }
    const dx = new Set(s.line === null ? [] : [s.line]); s.party.forEach(p => dx.add(p.line));
    if (o.dex !== undefined) { if (!Array.isArray(o.dex) || o.dex.length > nl) return bad('Pokédex inválida.'); for (const d of o.dex) { if (!isInt(d, 0, nl - 1)) return bad('Pokédex inválida.'); dx.add(d); } }
    s.dex = Array.from(dx).sort((a, b) => a - b);
    s.misses = o.misses === undefined ? 0 : o.misses;
    if (!isInt(s.misses, 0, 100)) return bad('misses inválido.');
    const maxLvl = Math.max(s.level, ...s.party.map(p => p.level));
    const bg = L.BACKGROUNDS.find(b => b.id === o.bg);
    if (!bg || bg.lvl > maxLvl) return bad('Fundo inválido.');
    s.bg = bg.id;
    if (!isInt(o.totalDone, 0, MAX_COUNT)) return bad('totalDone inválido.');
    s.totalDone = o.totalDone;
    if (!isInt(o.createdAt, 0, MAX_TS)) return bad('createdAt inválido.');
    s.createdAt = o.createdAt;
    return { ok: true, state: s };
  }

  function safeGet(k) { try { return storage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { storage.setItem(k, v); return true; } catch (e) { return false; } }

  function init(manifest, opts) {
    opts = opts || {};
    M = manifest || { creatures: { lines: [] }, items: [] };
    if (M && typeof M.storageKey === 'string' && /^[a-z0-9-]{3,40}$/.test(M.storageKey)) { KEY = M.storageKey; KEY_BAD = KEY + '-corrompido'; }
    items = Array.isArray(M.items) ? M.items.filter(i => i && typeof i.file === 'string' && RARS.indexOf(i.rarity) >= 0) : [];
    itemFiles = new Set(items.map(i => i.file));
    rng = opts.rng || Math.random; now = opts.now || Date.now;
    storage = opts.storage || (typeof localStorage !== 'undefined' ? (function () { try { return localStorage; } catch (e) { return null; } })() : null) || memStorage();
    S = null;
    const raw = safeGet(KEY);
    if (raw !== null && raw !== undefined) {
      let r;
      try { const p = JSON.parse(raw); r = validate(isObj(p) && p.v === undefined && has(p, 'tasks') ? Object.assign({}, p, { v: 1 }) : p); } catch (e) { r = { ok: false }; }
      if (r.ok) S = r.state; else safeSet(KEY_BAD, raw);
    }
    if (!S) { S = freshState(); }
    commit(true);
    return api;
  }
  function commit(quiet) {
    snap = null;
    safeSet(KEY, JSON.stringify(S));
    if (!quiet) for (const f of Array.from(subs)) { try { f(); } catch (e) { /* ouvinte não derruba o store */ } }
  }
  function deepFreeze(o) { if (o && typeof o === 'object') { Object.freeze(o); for (const k of Object.keys(o)) deepFreeze(o[k]); } return o; }
  function get() { if (!snap) snap = deepFreeze(JSON.parse(JSON.stringify(S))); return snap; }
  function subscribe(fn) { if (typeof fn !== 'function') throw new Error('Ouvinte inválido.'); subs.add(fn); return () => { subs.delete(fn); }; }

  function newId() { return now().toString(36) + Math.floor(rng() * 1e9).toString(36) + S.tasks.length.toString(36); }
  /** Libera espaço removendo concluídas antigas (as corrigidas à mão, que alimentam o aprendizado, saem por último). */
  function prune() {
    const done = S.tasks.filter(t => t.doneAt !== null).sort((a, b) => (a.manual - b.manual) || (a.doneAt - b.doneAt));
    const drop = new Set(done.slice(0, Math.max(100, S.tasks.length - MAX_TASKS + 100)).map(t => t.id));
    S.tasks = S.tasks.filter(t => !drop.has(t.id));
  }
  function suggest(text, days) {
    return L.suggestDifficulty(text, days, S.tasks.filter(t => t.manual).slice(-300));
  }
  function addTask(text, days, diff, manual) {
    if (typeof text !== 'string') throw new Error('Texto inválido.');
    const t = text.trim();
    if (!t || t.length > 300) throw new Error('O texto deve ter de 1 a 300 caracteres.');
    if (!isInt(days, 1, 60)) throw new Error('O prazo deve ser um número inteiro de 1 a 60 dias.');
    if (diff === undefined || diff === null) { diff = suggest(t, days); manual = false; }
    else if (DIFFS.indexOf(diff) < 0) throw new Error('Dificuldade inválida.');
    if (S.tasks.length >= MAX_TASKS) prune();
    if (S.tasks.length >= MAX_TASKS) throw new Error('Limite de tarefas ativas atingido. Conclua ou exclua alguma.');
    let id = newId(); while (S.tasks.some(x => x.id === id)) id += 'x';
    const task = { id, text: t, days, diff, manual: manual === true, createdAt: now(), doneAt: null, xpGained: null };
    S.tasks.push(task); commit();
    return JSON.parse(JSON.stringify(task));
  }
  function findTask(id) { return S.tasks.find(t => t.id === id); }
  function setTaskDiff(id, diff) {
    if (DIFFS.indexOf(diff) < 0) throw new Error('Dificuldade inválida.');
    const t = findTask(id); if (!t) throw new Error('Tarefa não encontrada.');
    t.diff = diff; t.manual = true; commit();
  }
  function deleteTask(id) {
    const i = S.tasks.findIndex(t => t.id === id); if (i < 0) throw new Error('Tarefa não encontrada.');
    S.tasks.splice(i, 1); commit();
  }
  function bonus() { return L.collectionBonus(items, S.owned); }
  function stageOf(level) {
    const ln = S.line === null ? null : lines()[S.line];
    return L.stageFor(level, ln ? ln.stages.length : 1, S.hatched);
  }
  function completeTask(id) {
    const t = findTask(id);
    if (!t) throw new Error('Tarefa não encontrada.');
    if (t.doneAt !== null) throw new Error('Tarefa já concluída.');
    const n = now(), key = L.dayKey(n);
    if (S.daily.date !== key) S.daily = { date: key, xp: 0, drops: 0, enc: 0 };
    const award = L.awardXp(t, n, bonus(), S.daily);
    const before = { level: S.level, xp: S.xp, stage: stageOf(S.level) };
    let levelsGained = 0, drop = null, hatched = false, encounter = null;
    if (award.xp > 0) {
      const r = L.addXp(S.level, S.xp, award.xp);
      S.level = r.level; S.xp = r.xp; levelsGained = r.levelsGained;
      S.daily.xp += award.xp;
      if (S.line !== null && !S.hatched) { S.hatched = true; hatched = true; }
      const canDrop = !award.overflow && (S.daily.drops || 0) < L.MAX_DROPS_DAY;
      const roll = canDrop ? L.rollDrop(t.diff, S.pity, rng, 0.5 + 0.5 * award.factor) : { rarity: null, pity: S.pity };
      S.pity = roll.pity;
      if (roll.rarity) {
        S.daily.drops = (S.daily.drops || 0) + 1;
        const item = L.pickItem(items, roll.rarity, S.owned, rng);
        if (item) { S.owned[item.file] = Math.min(MAX_QTY, (S.owned[item.file] || 0) + 1); drop = { rarity: roll.rarity, item }; }
      }
    }
    if (award.xp > 0 && !hatched && S.hatched && !award.overflow && (S.daily.enc || 0) < L.MAX_ENCOUNTERS_DAY && L.rollEncounter(t.diff, rng, 0.5 + 0.5 * award.factor)) {
      const wild = L.pickWildLine(lines(), new Set(S.dex), rng);
      if (wild !== null) {
        const ball = L.bestBall(S.owned), chance = L.catchChance(ball, S.misses), caught = rng() < chance;
        if (ball) { S.owned[ball.file]--; if (S.owned[ball.file] <= 0) delete S.owned[ball.file]; }
        S.daily.enc = (S.daily.enc || 0) + 1;
        if (caught) { S.party.push({ line: wild, name: String(lines()[wild].name || 'Pet').split(' › ')[0].slice(0, 20), level: 1, xp: 0 }); S.dex.push(wild); S.dex.sort((a, b) => a - b); S.misses = 0; } else S.misses++;
        encounter = { line: wild, caught, ball: ball ? ball.file : null, chance };
      }
    }
    t.doneAt = n; t.xpGained = award.xp; S.totalDone++;
    const after = { level: S.level, xp: S.xp, stage: stageOf(S.level) };
    const evolved = !hatched && before.stage >= 0 && after.stage > before.stage;
    commit();
    return { task: JSON.parse(JSON.stringify(t)), award, drop, before, after, levelsGained, hatched, evolved, encounter };
  }
  function chooseLine(i) {
    if (S.hatched) throw new Error('O pet já nasceu.');
    if (!isInt(i, 0, lines().length - 1)) throw new Error('Linha inválida.');
    S.line = i; if (S.dex.indexOf(i) < 0) { S.dex.push(i); S.dex.sort((a, b) => a - b); } commit();
  }
  /** Troca o pet ativo por um do time (o ativo vai para o time com nível e XP). */
  function swapTo(i) {
    if (!S.hatched) throw new Error('Choque o ovo antes de trocar de pet.');
    if (!isInt(i, 0, S.party.length - 1)) throw new Error('Pet inválido.');
    const p = S.party[i], cur = { line: S.line, name: S.name, level: S.level, xp: S.xp };
    S.party[i] = cur; S.line = p.line; S.name = p.name; S.level = p.level; S.xp = p.xp; commit();
  }
  function rename(name) {
    if (typeof name !== 'string') throw new Error('Nome inválido.');
    const n = name.trim(); if (!n || n.length > 20) throw new Error('O nome deve ter de 1 a 20 caracteres.');
    S.name = n; commit();
  }
  function setBg(id) {
    const b = L.BACKGROUNDS.find(x => x.id === id);
    if (!b) throw new Error('Fundo inválido.');
    if (b.lvl > Math.max(S.level, ...S.party.map(p => p.level))) throw new Error('Fundo bloqueado: requer nível ' + b.lvl + '.');
    S.bg = b.id; commit();
  }
  function stats() {
    const byRarity = {}; RARS.forEach(r => { byRarity[r] = { have: 0, total: 0 }; });
    let owned = 0, total = 0;
    for (const i of items) { byRarity[i.rarity].total++; total++; if (S.owned[i.file]) { byRarity[i.rarity].have++; owned++; } }
    return { owned, total, byRarity };
  }
  function exportJSON() { return JSON.stringify(S, null, 1); }
  function importJSON(str) {
    if (typeof str !== 'string' || str.length > MAX_IMPORT) return { ok: false, error: 'Arquivo inválido ou grande demais.' };
    let p; try { p = JSON.parse(str); } catch (e) { return { ok: false, error: 'JSON inválido.' }; }
    let r; try { r = validate(p); } catch (e) { return { ok: false, error: 'Arquivo inválido.' }; }
    if (!r.ok) return r;
    S = r.state; commit();
    return { ok: true };
  }
  function reset() { S = freshState(); commit(); }

  const api = { init, get, subscribe, suggest, addTask, setTaskDiff, deleteTask, completeTask, chooseLine, swapTo, rename, setBg, bonus, stats, exportJSON, importJSON, reset, get KEY() { return KEY; }, get KEY_BAD() { return KEY_BAD; } };
  root.QuestStore = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

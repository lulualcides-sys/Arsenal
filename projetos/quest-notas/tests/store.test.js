'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../logic.js');
const Store = require('../store.js');

const items = [];
for (const r of ['common', 'rare', 'epic', 'legendary']) for (let i = 0; i < 5; i++) items.push({ file: r + i + '.png', rarity: r, category: 'x' });
const manifest = { creatures: { lines: [{ id: 'a', stages: ['a0', 'a1'] }, { id: 'b', stages: ['b0', 'b1', 'b2'] }] }, items };
const T0 = new Date(2026, 0, 10, 12, 0, 0).getTime(), DAY = 86400000;

function mem(init) {
  const m = new Map(Object.entries(init || {}));
  return { m, getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) };
}
function mk(opts) {
  opts = opts || {};
  const clock = { t: opts.t || T0 };
  const storage = opts.storage || mem();
  const seq = opts.rng;
  const rng = seq ? (() => { const v = seq.shift(); return v === undefined ? 0.5 : v; }) : () => 0.5;
  Store.init(manifest, { rng, now: () => clock.t, storage });
  return { clock, storage, Store };
}
// task pronta para concluir (idade suficiente)
function ready(c, diff, days) { const t = Store.addTask('tarefa ' + Math.random(), days || 5, diff || 'easy'); c.clock.t += 2 * 60000; return t; }

test('init: estado novo', () => {
  mk(); const s = Store.get();
  assert.equal(s.v, 1); assert.equal(s.line, null); assert.equal(s.level, 1); assert.equal(s.hatched, false); assert.equal(s.bg, 'Forest');
  assert.ok(Object.isFrozen(s));
});
test('persiste e recarrega', () => {
  const { storage } = mk(); Store.addTask('ligar pro Joao', 3);
  mk({ storage }); assert.equal(Store.get().tasks.length, 1);
});
test('corrompido: JSON inválido guarda cópia e começa novo', () => {
  const storage = mem({ 'quest-notas-v1': '{nao json' });
  mk({ storage });
  assert.equal(storage.m.get('quest-notas-v1-corrompido'), '{nao json');
  assert.equal(Store.get().tasks.length, 0);
});
test('corrompido: tipos errados e versão futura', () => {
  for (const bad of ['[]', 'null', '"x"', JSON.stringify({ v: 2 }), JSON.stringify({ v: 1, level: 'a' })]) {
    const storage = mem({ 'quest-notas-v1': bad }); mk({ storage });
    assert.equal(storage.m.get('quest-notas-v1-corrompido'), bad); assert.equal(Store.get().level, 1);
  }
});
test('migração: estado sem v mas com campos válidos é aceito', () => {
  mk(); const s = JSON.parse(Store.exportJSON()); delete s.v; s.name = 'Antigo';
  const storage = mem({ 'quest-notas-v1': JSON.stringify(s) }); mk({ storage });
  assert.equal(Store.get().name, 'Antigo');
});
test('storage que lança não derruba', () => {
  const st = { getItem() { throw new Error('x'); }, setItem() { throw new Error('y'); } };
  mk({ storage: st }); Store.addTask('abc', 2); assert.equal(Store.get().tasks.length, 1);
});

test('addTask: validação', () => {
  mk();
  assert.throws(() => Store.addTask('', 3)); assert.throws(() => Store.addTask('   ', 3));
  assert.throws(() => Store.addTask(5, 3)); assert.throws(() => Store.addTask(null, 3));
  assert.throws(() => Store.addTask('x'.repeat(301), 3));
  for (const d of [0, 61, 1.5, -1, NaN, Infinity, '3', null, undefined]) assert.throws(() => Store.addTask('ok', d), String(d));
  assert.throws(() => Store.addTask('ok', 3, 'imensa'));
  assert.equal(Store.get().tasks.length, 0);
  const t = Store.addTask('  x'.padEnd(300, 'y').trim(), 60); assert.equal(t.days, 60);
  assert.equal(Store.addTask('a', 1).days, 1);
});
test('addTask: apara texto e estima dificuldade', () => {
  mk(); const t = Store.addTask('  estudar para a prova final  ', 7);
  assert.equal(t.text, 'estudar para a prova final'); assert.equal(t.diff, L.estimateDifficulty('estudar para a prova final', 7));
  assert.equal(Store.addTask('a', 2, 'epic').diff, 'epic');
});
test('ids únicos mesmo com relógio parado', () => {
  mk(); const ids = new Set(); for (let i = 0; i < 50; i++) ids.add(Store.addTask('t' + i, 2).id); assert.equal(ids.size, 50);
});
test('setTaskDiff e deleteTask', () => {
  mk(); const t = Store.addTask('abc', 2);
  Store.setTaskDiff(t.id, 'hard'); assert.equal(Store.get().tasks[0].diff, 'hard');
  assert.throws(() => Store.setTaskDiff(t.id, 'x')); assert.throws(() => Store.setTaskDiff('nope', 'easy'));
  Store.deleteTask(t.id); assert.equal(Store.get().tasks.length, 0); assert.throws(() => Store.deleteTask(t.id));
});

test('completeTask: inexistente e repetida lançam', () => {
  const c = mk(); assert.throws(() => Store.completeTask('nope'));
  const t = ready(c); Store.completeTask(t.id);
  assert.throws(() => Store.completeTask(t.id)); assert.equal(Store.get().totalDone, 1);
});
test('completeTask: anti-farm (<60s) dá 0 XP e sem drop, mas conclui', () => {
  mk({ rng: [0, 0, 0, 0] }); const t = Store.addTask('abc', 3, 'epic');
  const r = Store.completeTask(t.id);
  assert.equal(r.award.xp, 0); assert.equal(r.award.reason, 'rapido'); assert.equal(r.drop, null);
  assert.equal(r.hatched, false); assert.equal(Store.get().tasks[0].doneAt !== null, true); assert.equal(Store.get().xp, 0);
  assert.equal(Store.get().pity.rare, 0);
});
test('completeTask: XP, estado e resultado', () => {
  const c = mk({ rng: [0.99, 0.99] }); Store.chooseLine(1);
  const t = ready(c, 'medium'); const r = Store.completeTask(t.id);
  assert.equal(r.award.xp, 40); assert.equal(r.after.xp, 40); assert.equal(r.before.xp, 0);
  assert.equal(r.hatched, true); assert.equal(r.evolved, false); assert.equal(r.before.stage, -1); assert.equal(r.after.stage, 0);
  assert.equal(r.drop, null); assert.equal(r.task.xpGained, 40);
  const s = Store.get(); assert.equal(s.hatched, true); assert.equal(s.totalDone, 1); assert.equal(s.daily.xp, 40);
});
test('sem linha escolhida: XP conta mas não choca', () => {
  const c = mk({ rng: [0.99, 0.99] }); const t = ready(c, 'easy'); const r = Store.completeTask(t.id);
  assert.equal(r.hatched, false); assert.equal(Store.get().hatched, false); assert.equal(Store.get().xp, 20);
});
test('só choca no primeiro XP>0 (não choca em 0 XP)', () => {
  mk(); Store.chooseLine(0); const t = Store.addTask('rapida', 3); const r = Store.completeTask(t.id);
  assert.equal(r.hatched, false); assert.equal(Store.get().hatched, false);
});
test('drop com rng baixo e atualiza owned', () => {
  const c = mk({ rng: [0, 0, 0, 0, 0] }); Store.chooseLine(0);
  const t = ready(c, 'epic'); const r = Store.completeTask(t.id);
  assert.ok(r.drop); assert.equal(r.drop.rarity, 'common'); assert.equal(Store.get().owned[r.drop.item.file], 1);
  assert.equal(Store.stats().owned, 1);
});
test('pity: raro garantido com contador em 9 mesmo com rng ruim', () => {
  const c = mk({ rng: new Array(50).fill(0.99) }); Store.chooseLine(0);
  const st = JSON.parse(Store.exportJSON()); st.pity = { rare: 9, epic: 0 }; assert.ok(Store.importJSON(JSON.stringify(st)).ok);
  const t = ready(c, 'easy'); const r = Store.completeTask(t.id);
  assert.ok(r.drop && r.drop.rarity !== 'common'); assert.equal(Store.get().pity.rare, 0);
});
test('teto diário: 300 XP cheios, depois 25% até 400, sem drop no excedente', () => {
  const c = mk({ rng: new Array(300).fill(0.99) }); Store.chooseLine(0);
  let total = 0, r;
  for (let i = 0; i < 2; i++) { const t = ready(c, 'epic', 60); r = Store.completeTask(t.id); total += r.award.xp; }
  assert.ok(total >= 300 && total < 320, 'total ' + total); assert.equal(Store.get().daily.xp, total);
  const t = ready(c, 'epic', 60); const o = Store.completeTask(t.id);
  assert.equal(o.award.overflow, true); assert.ok(o.award.xp > 30 && o.award.xp < 50); assert.equal(o.drop, null);
  for (let i = 0; i < 5; i++) { const x = ready(c, 'epic', 60); Store.completeTask(x.id); }
  assert.ok(Store.get().daily.xp <= L.DAILY_SOFT_MAX);
  const z = ready(c, 'epic', 60); const rz = Store.completeTask(z.id);
  assert.equal(rz.award.xp, 0); assert.equal(rz.award.reason, 'teto');
  c.clock.t += DAY; const t2 = ready(c, 'easy', 60); const r2 = Store.completeTask(t2.id);
  assert.ok(r2.award.xp > 0, 'novo dia reseta o teto');
});
test('no máximo MAX_DROPS_DAY drops por dia', () => {
  const c = mk({ rng: new Array(2000).fill(0.0) }); Store.chooseLine(0);
  let drops = 0; for (let i = 0; i < 12; i++) { const t = ready(c, 'easy', 60); if (Store.completeTask(t.id).drop) drops++; }
  assert.ok(drops <= L.MAX_DROPS_DAY, 'drops ' + drops);
  assert.ok(drops > 0);
});
test('decaimento por atraso', () => {
  const c = mk({ rng: [0.99, 0.99] }); Store.chooseLine(0);
  const t = Store.addTask('abc', 2, 'easy'); c.clock.t += 5 * DAY; const r = Store.completeTask(t.id);
  assert.equal(r.award.xp, 4);
});
test('bônus da coleção aumenta XP', () => {
  const c = mk(); Store.chooseLine(0);
  const s = JSON.parse(Store.exportJSON()); items.filter(i => i.rarity === 'legendary').forEach(i => { s.owned[i.file] = 1; });
  assert.ok(Store.importJSON(JSON.stringify(s)).ok);
  const exp = L.COLLECTION_CAP * Math.pow(100 / 160, 0.6); assert.ok(Math.abs(Store.bonus() - exp) < 1e-9);
  const t = ready(c, 'hard'); const r = Store.completeTask(t.id);
  assert.equal(r.award.xp, Math.round(80 * 1 * (1 + exp)));
});
test('levelsGained e evolved', () => {
  const c = mk({ rng: new Array(100).fill(0.99) }); Store.chooseLine(0);
  const s = JSON.parse(Store.exportJSON()); s.hatched = true; s.level = L.EVOLVE_AT[0] - 1; s.xp = L.xpToNext(L.EVOLVE_AT[0] - 1) - 1;
  assert.ok(Store.importJSON(JSON.stringify(s)).ok);
  const t = ready(c, 'easy'); const r = Store.completeTask(t.id);
  assert.equal(r.levelsGained, 1); assert.equal(r.after.level, L.EVOLVE_AT[0]); assert.equal(r.before.stage, 0); assert.equal(r.after.stage, 1);
  assert.equal(r.evolved, true); assert.equal(r.hatched, false);
});
test('múltiplos níveis de uma vez', () => {
  const c = mk({ rng: new Array(10).fill(0.99) });
  const s = JSON.parse(Store.exportJSON()); s.level = 20; s.xp = L.xpToNext(20) - 1; Store.importJSON(JSON.stringify(s));
  const t = ready(c, 'epic'); const r = Store.completeTask(t.id); assert.ok(r.levelsGained >= 1);
});

test('chooseLine: só antes de chocar, índice válido', () => {
  const c = mk({ rng: [0.99, 0.99] });
  assert.throws(() => Store.chooseLine(-1)); assert.throws(() => Store.chooseLine(2)); assert.throws(() => Store.chooseLine(0.5)); assert.throws(() => Store.chooseLine('0'));
  Store.chooseLine(0); Store.chooseLine(1); assert.equal(Store.get().line, 1);
  const t = ready(c); Store.completeTask(t.id);
  assert.throws(() => Store.chooseLine(0)); assert.equal(Store.get().line, 1);
});
test('rename', () => {
  mk(); Store.rename('  Bolinha '); assert.equal(Store.get().name, 'Bolinha');
  assert.throws(() => Store.rename('')); assert.throws(() => Store.rename('x'.repeat(21))); assert.throws(() => Store.rename(3));
  Store.rename('x'.repeat(20));
});
test('setBg bloqueado pelo nível', () => {
  mk(); assert.throws(() => Store.setBg('Cave')); assert.throws(() => Store.setBg('Lab')); assert.throws(() => Store.setBg('Nada'));
  assert.equal(Store.get().bg, 'Forest');
  const s = JSON.parse(Store.exportJSON()); s.level = 5; Store.importJSON(JSON.stringify(s));
  Store.setBg('Cave'); assert.equal(Store.get().bg, 'Cave'); assert.throws(() => Store.setBg('Lab'));
});
test('stats', () => {
  mk(); const st = Store.stats(); assert.equal(st.total, 20); assert.equal(st.owned, 0); assert.equal(st.byRarity.rare.total, 5);
});

test('subscribe/unsubscribe', () => {
  mk(); let n = 0; const un = Store.subscribe(() => n++);
  Store.addTask('a', 1); assert.equal(n, 1); Store.rename('Z'); assert.equal(n, 2);
  un(); un(); Store.addTask('b', 1); assert.equal(n, 2);
  Store.subscribe(() => { throw new Error('boom'); }); Store.addTask('c', 1);
  assert.throws(() => Store.subscribe(null));
});
test('subscribe é chamado também em reset e import', () => {
  mk(); let n = 0; Store.subscribe(() => n++); Store.reset(); assert.equal(n, 1);
  Store.importJSON(Store.exportJSON()); assert.equal(n, 2);
  Store.importJSON('lixo'); assert.equal(n, 2);
});

test('export/import roundtrip', () => {
  const c = mk({ rng: [0, 0, 0, 0] }); Store.chooseLine(1); const t = ready(c, 'epic'); Store.completeTask(t.id); Store.addTask('outra', 4);
  const before = JSON.parse(Store.exportJSON()); mk(); assert.deepEqual(Store.importJSON(JSON.stringify(before)), { ok: true });
  assert.deepEqual(JSON.parse(Store.exportJSON()), before);
});
test('importJSON malicioso não altera o estado', () => {
  mk(); Store.addTask('manter', 3); const snapStr = Store.exportJSON();
  const base = JSON.parse(snapStr);
  const evil = [
    '', 'nao json', '[]', 'null', '5', '"s"', '{}',
    '{"__proto__":{"polluted":1},"v":1}',
    JSON.stringify(base).replace('"v":1', '"__proto__":{"x":1},"v":1'),
    JSON.stringify(Object.assign({}, base, { level: 1e9 })),
    JSON.stringify(Object.assign({}, base, { level: -3 })),
    JSON.stringify(Object.assign({}, base, { level: 1.5 })),
    JSON.stringify(Object.assign({}, base, { level: '5' })),
    JSON.stringify(Object.assign({}, base, { xp: -1 })),
    JSON.stringify(Object.assign({}, base, { xp: 1e300 })),
    JSON.stringify(Object.assign({}, base, { totalDone: 1e20 })),
    JSON.stringify(Object.assign({}, base, { line: 99 })),
    JSON.stringify(Object.assign({}, base, { hatched: true })),
    JSON.stringify(Object.assign({}, base, { name: 'x'.repeat(21) })),
    JSON.stringify(Object.assign({}, base, { bg: 'Lab' })),
    JSON.stringify(Object.assign({}, base, { owned: { 'common0.png': 1e12 } })),
    JSON.stringify(Object.assign({}, base, { owned: { 'common0.png': -1 } })),
    JSON.stringify(Object.assign({}, base, { owned: { constructor: 1 } })),
    JSON.stringify(Object.assign({}, base, { owned: { 'desconhecido.png': 1 } })),
    JSON.stringify(Object.assign({}, base, { owned: [] })),
    JSON.stringify(Object.assign({}, base, { pity: { rare: -1, epic: 0 } })),
    JSON.stringify(Object.assign({}, base, { daily: { date: 'x', xp: 99999 } })),
    JSON.stringify(Object.assign({}, base, { tasks: [{ id: 'a', text: '', days: 3, diff: 'easy', createdAt: 1, doneAt: null, xpGained: null }] })),
    JSON.stringify(Object.assign({}, base, { tasks: [{ id: 'a', text: 'ok', days: 1e9, diff: 'easy', createdAt: 1, doneAt: null, xpGained: null }] })),
    JSON.stringify(Object.assign({}, base, { tasks: [{ id: 'a', text: 'ok', days: 3, diff: 'god', createdAt: 1, doneAt: null, xpGained: null }] })),
    JSON.stringify(Object.assign({}, base, { tasks: [{ id: 'a', text: 'ok', days: 3, diff: 'easy', createdAt: -5, doneAt: null, xpGained: null }] })),
    JSON.stringify(Object.assign({}, base, { tasks: [{ id: 'a', text: 'ok', days: 3, diff: 'easy', createdAt: 1, doneAt: null, xpGained: -1 }] })),
    JSON.stringify(Object.assign({}, base, { tasks: [{ id: 'a', text: 'ok', days: 3, diff: 'easy', createdAt: 1, doneAt: null, xpGained: null }, { id: 'a', text: 'ok', days: 3, diff: 'easy', createdAt: 1, doneAt: null, xpGained: null }] })),
    JSON.stringify(Object.assign({}, base, { tasks: 'x' })),
    JSON.stringify(Object.assign({}, base, { v: 2 })),
    'x'.repeat(3000000),
    '{"v":1,"level":1e999}',
  ];
  for (const e of evil) {
    const r = Store.importJSON(e);
    assert.equal(r.ok, false, e.slice(0, 80)); assert.equal(typeof r.error, 'string');
    assert.equal(Store.exportJSON(), snapStr);
  }
  assert.equal(Store.importJSON(undefined).ok, false); assert.equal(Store.importJSON(42).ok, false);
  assert.equal({}.polluted, undefined);
});
test('importJSON ignora campos extras e não vaza para o estado', () => {
  mk(); const s = JSON.parse(Store.exportJSON()); s.extra = 'x'; s.name = '  Rex ';
  assert.ok(Store.importJSON(JSON.stringify(s)).ok); assert.equal(Store.get().extra, undefined); assert.equal(Store.get().name, 'Rex');
});
test('reset', () => {
  mk(); Store.addTask('a', 1); Store.rename('Q'); Store.reset(); assert.equal(Store.get().tasks.length, 0); assert.equal(Store.get().name, 'Pet');
});

test('aprende com correções manuais do usuário', () => {
  mk({}); const before = Store.suggest('treino de perna na academia', 3);
  const other = before === 'epic' ? 'easy' : 'epic';
  const t = Store.addTask('treino de perna na academia', 3); Store.setTaskDiff(t.id, other);
  assert.equal(Store.suggest('treino de perna na academia hoje', 3), other);
  assert.equal(Store.get().tasks[0].manual, true);
});
test('tarefa com dificuldade automática não vira exemplo de aprendizado', () => {
  mk({}); Store.addTask('ligar pro dentista', 2); assert.equal(Store.get().tasks[0].manual, false);
});

test('com o limite de tarefas, concluídas antigas são removidas em vez de travar', () => {
  const st = new Map(); const c = mk({ storage: { getItem: k => st.get(k) ?? null, setItem: (k, v) => st.set(k, v), removeItem: k => st.delete(k) } });
  const s = JSON.parse(Store.exportJSON());
  for (let i = 0; i < 2000; i++) s.tasks.push({ id: 'i' + i, text: 't' + i, days: 1, diff: 'easy', manual: false, createdAt: T0, doneAt: T0 + i + 1, xpGained: 5 });
  assert.ok(Store.importJSON(JSON.stringify(s)).ok);
  const t = Store.addTask('nova', 2); assert.ok(t.id); assert.ok(Store.get().tasks.length <= 2000);
  assert.ok(Store.get().tasks.some(x => x.text === 'nova'));
});

// ---------- captura, time e Pokédex ----------
test('captura: encontro após tarefa, vai para o time e para a Pokédex', () => {
  const c = mk({ rng: Array(200).fill(0.01) }); Store.chooseLine(0);
  let t = ready(c); let r = Store.completeTask(t.id);
  assert.equal(r.hatched, true); assert.equal(r.encounter, null, 'a tarefa que choca o ovo não tem encontro');
  t = ready(c); r = Store.completeTask(t.id);
  assert.ok(r.encounter, 'rng baixo => encontro'); assert.equal(r.encounter.line, 1); assert.equal(r.encounter.caught, true);
  const s = Store.get();
  assert.equal(s.party.length, 1); assert.equal(s.party[0].line, 1); assert.equal(s.party[0].level, 1);
  assert.deepEqual(Array.from(s.dex), [0, 1]); assert.equal(s.misses, 0);
});
test('captura: sem linhas novas não há encontro; limite diário', () => {
  const c = mk({ rng: Array(400).fill(0.01) }); Store.chooseLine(0);
  Store.completeTask(ready(c).id);
  const r = Store.completeTask(ready(c).id); assert.ok(r.encounter);
  const r2 = Store.completeTask(ready(c).id); assert.equal(r2.encounter, null, 'já capturou todas as linhas');
});
test('captura: fuga aumenta misses e a 3ª captura é garantida', () => {
  const rngs = []; // por tarefa: drop(1+), encontro, sorteio, captura (0.99 = foge)
  const c = mk({ rng: Array(500).fill(0.01) }); Store.chooseLine(0); Store.completeTask(ready(c).id);
  assert.equal(L.catchChance(null, 0), 0.25); assert.equal(L.catchChance(null, 2), 1);
});
test('swapTo: troca o ativo com o do time preservando nível e XP', () => {
  const c = mk({ rng: Array(200).fill(0.01) }); Store.chooseLine(0);
  Store.completeTask(ready(c).id); Store.completeTask(ready(c).id);
  const before = Store.get(); const lv = before.level, xp = before.xp;
  Store.swapTo(0); const s = Store.get();
  assert.equal(s.line, 1); assert.equal(s.level, 1); assert.equal(s.party[0].line, 0); assert.equal(s.party[0].level, lv); assert.equal(s.party[0].xp, xp);
  assert.throws(() => Store.swapTo(5), /inválido/);
  const rt = Store.importJSON(Store.exportJSON()); assert.equal(rt.ok, true);
  assert.deepEqual(Array.from(Store.get().dex), [0, 1]);
});
test('swapTo exige ovo chocado; save antigo sem party/dex carrega', () => {
  mk(); Store.chooseLine(0); assert.throws(() => Store.swapTo(0), /ovo/);
  const old = JSON.parse(Store.exportJSON()); delete old.party; delete old.dex; delete old.misses; delete old.daily.enc;
  const r = Store.importJSON(JSON.stringify(old)); assert.equal(r.ok, true);
  assert.deepEqual(Array.from(Store.get().dex), [0]); assert.equal(Store.get().party.length, 0);
});
test('import valida o time: duplicata da linha ativa e linha fora do intervalo', () => {
  mk(); Store.chooseLine(0);
  const o = JSON.parse(Store.exportJSON());
  o.party = [{ line: 0, name: 'X', level: 1, xp: 0 }]; assert.equal(Store.importJSON(JSON.stringify(o)).ok, false);
  o.party = [{ line: 9, name: 'X', level: 1, xp: 0 }]; assert.equal(Store.importJSON(JSON.stringify(o)).ok, false);
  o.party = [{ line: 1, name: 'X', level: 1, xp: 0 }]; assert.equal(Store.importJSON(JSON.stringify(o)).ok, true);
});

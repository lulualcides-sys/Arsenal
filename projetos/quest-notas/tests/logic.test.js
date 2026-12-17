const test = require('node:test'); const assert = require('node:assert');
const L = require('../logic.js'); const D = L.DAY;

test('dificuldade: exemplos típicos', () => {
  assert.strictEqual(L.estimateDifficulty('ligar pro dentista'), 'easy');
  assert.ok(['hard', 'epic'].includes(L.estimateDifficulty('estudar 2 horas de matemática para a prova')));
  assert.strictEqual(L.estimateDifficulty('terminar o projeto da monografia e entregar'), 'epic');
  assert.strictEqual(L.estimateDifficulty(''), 'easy');
  assert.ok(L.ORDER.includes(L.estimateDifficulty('x'.repeat(5000))));
});
test('decaimento: 100% no dia, 40% no prazo, 20% depois, monotônico', () => {
  const t0 = 0;
  assert.strictEqual(L.decayFactor(t0, 5, 0.5 * D), 1);
  assert.strictEqual(L.decayFactor(t0, 5, 5 * D), 0.4);
  assert.strictEqual(L.decayFactor(t0, 5, 9 * D), 0.2);
  let prev = 2; for (let h = 0; h < 24 * 8; h += 3) { const f = L.decayFactor(t0, 5, h * 3600000); assert.ok(f <= prev + 1e-9); prev = f; }
  assert.strictEqual(L.decayFactor(t0, 1, 0.9 * D), 1);
});
test('XP: anti-farm, bônus e teto diário', () => {
  const now = 10 * D, mk = (age, diff = 'hard') => ({ createdAt: now - age, days: 3, diff });
  assert.strictEqual(L.awardXp(mk(30000), now, 0, null).xp, 0);
  assert.strictEqual(L.awardXp(mk(3600000), now, 0, null).xp, 80);
  assert.strictEqual(L.awardXp(mk(3600000), now, 0.25, null).xp, 100);
  const r = L.awardXp(mk(3600000), now, 0, { date: L.dayKey(now), xp: 280 });
  assert.strictEqual(r.xp, 20 + Math.round(60 * 0.25)); assert.ok(r.capped);
  assert.strictEqual(L.awardXp(mk(3600000), now, 0, { date: L.dayKey(now), xp: 300 }).xp, 20);
  assert.strictEqual(L.awardXp(mk(3600000), now, 0, { date: L.dayKey(now), xp: 400 }).xp, 0);
});
test('nível: sobe várias vezes e preserva resto', () => {
  const r = L.addXp(1, 0, 1000); assert.ok(r.levelsGained >= 3); assert.ok(r.xp < L.xpToNext(r.level));
  assert.deepStrictEqual(L.addXp(1, 0, 10), { level: 1, xp: 10, levelsGained: 0 });
});
test('estágios da criatura', () => {
  assert.strictEqual(L.stageFor(1, 3, false), -1);
  assert.strictEqual(L.stageFor(1, 3, true), 0); assert.strictEqual(L.stageFor(L.EVOLVE_AT[0], 3, true), 1); assert.strictEqual(L.stageFor(7, 3, true), 0);
  assert.strictEqual(L.stageFor(15, 3, true), 2); assert.strictEqual(L.stageFor(14, 3, true), 1); assert.strictEqual(L.stageFor(30, 2, true), 1);
});
test('drops: distribuição plausível e pity garante raro/épico', () => {
  let s = 12345; const rng = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const count = { common: 0, rare: 0, epic: 0, legendary: 0, none: 0 }; let pity = { rare: 0, epic: 0 }, sinceRare = 0, maxGap = 0, sinceEpic = 0, maxEpic = 0;
  for (let i = 0; i < 20000; i++) {
    const r = L.rollDrop('medium', pity, rng); pity = r.pity; count[r.rarity || 'none']++;
    if (r.rarity) { sinceRare = r.rarity === 'common' ? sinceRare + 1 : 0; sinceEpic = ['epic', 'legendary'].includes(r.rarity) ? 0 : sinceEpic + 1; maxGap = Math.max(maxGap, sinceRare); maxEpic = Math.max(maxEpic, sinceEpic); }
  }
  assert.ok(count.none / 20000 > 0.35 && count.none / 20000 < 0.55, 'taxa sem drop ' + count.none);
  assert.ok(count.legendary > 0 && count.common > count.rare && count.rare > count.epic);
  assert.ok(maxGap <= L.PITY_RARE, 'pity raro ' + maxGap); assert.ok(maxEpic <= L.PITY_EPIC, 'pity épico ' + maxEpic);
});
test('pickItem prioriza novos; bônus de coleção tem teto', () => {
  const items = [{ file: 'a', rarity: 'rare' }, { file: 'b', rarity: 'rare' }, { file: 'c', rarity: 'epic' }];
  assert.strictEqual(L.pickItem(items, 'rare', { a: 1 }, () => 0).file, 'b');
  assert.strictEqual(L.pickItem(items, 'legendary', {}, () => 0), null);
  const many = Array.from({ length: 5000 }, (_, i) => ({ file: 'f' + i, rarity: 'legendary' })), own = {}; many.forEach(i => own[i.file] = 1);
  assert.strictEqual(L.collectionBonus(many, own), L.COLLECTION_CAP);
});

test('prazo longo sobe a dificuldade; sugestão aprende e ignora ruído', () => {
  const order = d => L.ORDER.indexOf(d);
  assert.ok(order(L.estimateDifficulty('organizar documentos', 20)) >= order(L.estimateDifficulty('organizar documentos', 1)));
  assert.strictEqual(L.suggestDifficulty('regar as plantas', 1, [{ text: 'regar as plantas do quintal', diff: 'hard' }]), 'hard');
  assert.strictEqual(L.suggestDifficulty('ligar pro dentista', 1, [{ text: 'comprar pão', diff: 'epic' }]), L.estimateDifficulty('ligar pro dentista', 1));
  assert.strictEqual(L.suggestDifficulty('x', 1, null), L.estimateDifficulty('x', 1));
});

test('captura: bolas, chance e sorteio da linha selvagem', () => {
  assert.equal(L.bestBall({ 'poke-ball.png': 2, 'great-ball.png': 1 }).file, 'great-ball.png');
  assert.equal(L.bestBall({ 'master-ball.png': 1, 'ultra-ball.png': 3 }).chance, 1);
  assert.equal(L.bestBall({}), null); assert.equal(L.bestBall({ 'poke-ball.png': 0 }), null);
  assert.equal(L.catchChance({ chance: 0.7 }, 0), 0.7); assert.equal(L.catchChance(null, 0), L.NO_BALL_CHANCE); assert.equal(L.catchChance(null, 2), 1);
  const lines = [{ stages: [1, 2] }, { stages: [1, 2, 3] }, { stages: [1, 2] }];
  assert.equal(L.pickWildLine(lines, new Set([0, 1, 2]), () => 0.5), null);
  assert.equal(L.pickWildLine(lines, new Set([0, 2]), () => 0.9), 1);
  const cnt = [0, 0, 0]; let k = 0; for (let i = 0; i < 5000; i++) cnt[L.pickWildLine(lines, new Set(), () => ((k = (k * 9301 + 49297) % 233280) / 233280))]++;
  assert.ok(cnt[0] > cnt[1] * 1.5 && cnt[2] > cnt[1] * 1.5, 'linhas de 2 estágios saem ~2x mais: ' + cnt);
  assert.equal(L.rollEncounter('epic', () => 0.37, 1), true); assert.equal(L.rollEncounter('easy', () => 0.17, 1), false);
});

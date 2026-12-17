// node --test projetos/quest-notas/tests
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const A = require('../anim.js');
const fx = JSON.parse(fs.readFileSync(path.join(__dirname, '../assets/fx/fx.json'), 'utf8'));

test('breath fica em faixa suave e o deslocamento é inteiro', () => {
  for (let t = 0; t < 5000; t += 37) {
    const b = A.breath(t);
    assert.ok(b.sx > 0.97 && b.sx < 1.03 && b.sy > 0.95 && b.sy < 1.05);
    assert.ok(Number.isInteger(b.bob) && b.bob >= -2 && b.bob <= 0);
  }
});
test('fxFrame percorre os quadros na ordem e acaba (sem loop)', () => {
  const d = fx['level-up'], total = d.frames.reduce((a, f) => a + f[4], 0);
  assert.strictEqual(A.fxFrame(d, 0), d.frames[0]);
  assert.strictEqual(A.fxFrame(d, total - 1), d.frames[d.frames.length - 1]);
  assert.strictEqual(A.fxFrame(d, total), null);
});
test('fxFrame repete quando o efeito é loop', () => {
  const d = fx['loot-beam'], total = d.frames.reduce((a, f) => a + f[4], 0);
  assert.strictEqual(A.fxFrame(d, total + 1), d.frames[0]);
});
test('dropY começa no alto, termina no chão e quica (não é monotônico)', () => {
  assert.strictEqual(A.dropY(0, 100), -100);
  assert.ok(Math.abs(A.dropY(1, 100)) < 1e-6);
  let subiu = false, prev = A.dropY(0, 100);
  for (let p = 0.01; p <= 1; p += 0.01) { const y = A.dropY(p, 100); if (y < prev - 0.5) subiu = true; prev = y; }
  assert.ok(subiu, 'deveria haver ao menos um quique');
});
test('wobble cresce com o progresso', () => {
  let m0 = 0, m1 = 0;
  for (let t = 0; t < 2000; t += 5) { m0 = Math.max(m0, Math.abs(A.wobble(0.05, t))); m1 = Math.max(m1, Math.abs(A.wobble(1, t))); }
  assert.ok(m1 > m0 * 4);
});
test('todos os efeitos do fx.json existem em disco e têm quadros válidos', () => {
  for (const [n, d] of Object.entries(fx)) {
    assert.ok(fs.existsSync(path.join(__dirname, '../assets/fx', d.sheet)), n);
    assert.ok(d.frames.length > 1 && d.frames.every(f => f[2] > 0 && f[3] > 0 && f[4] > 0), n);
  }
});
test('raridades usadas existem no fx.json', () => {
  for (const r of Object.values(A.RARITY)) assert.ok(fx[r.burst], r.burst);
});

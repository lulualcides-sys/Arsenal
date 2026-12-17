'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { estimateDifficulty, ORDER } = require('../logic.js');
const fx = require('./difficulty.fixture.json');

function score(items) {
  let exact = 0, near = 0;
  for (const x of items) {
    const d = Math.abs(ORDER.indexOf(estimateDifficulty(x.text)) - ORDER.indexOf(x.label));
    if (d === 0) exact++;
    if (d <= 1) near++;
  }
  return { exact: exact / items.length, near: near / items.length };
}

test('fixture tem >=150 tarefas, 4 níveis e ~30% de validação', () => {
  assert.ok(fx.length >= 150);
  for (const l of ORDER) assert.ok(fx.some((x) => x.label === l), l);
  const val = fx.filter((x) => x.split === 'val').length;
  assert.ok(val / fx.length >= 0.28 && val / fx.length <= 0.32);
});

for (const split of ['train', 'val']) {
  test(`acurácia no conjunto ${split}: exata >=70% e <=1 nível >=95%`, () => {
    const r = score(fx.filter((x) => x.split === split));
    assert.ok(r.exact >= 0.7, `exata ${r.exact}`);
    assert.ok(r.near >= 0.95, `<=1 nível ${r.near}`);
  });
}

test('entradas vazias/estranhas não quebram', () => {
  assert.strictEqual(estimateDifficulty(''), 'easy');
  assert.ok(ORDER.includes(estimateDifficulty(null)));
  assert.ok(ORDER.includes(estimateDifficulty('x'.repeat(1000))));
});

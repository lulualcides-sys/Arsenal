'use strict';
const test = require('node:test');
const assert = require('node:assert');

function fakeStorage() {
  const m = {};
  return { getItem: (k) => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, m };
}
function makeFake() {
  const log = { created: 0, osc: 0, masterGain: null };
  class Param { setValueAtTime() {} linearRampToValueAtTime() {} exponentialRampToValueAtTime() {} }
  class FakeCtx {
    constructor() {
      log.created++; this.currentTime = 0; this.sampleRate = 8000; this.state = 'running'; this.destination = {};
    }
    createGain() { const g = { gain: new Param(), connect() {} }; if (!log.masterGain) { log.masterGain = g; } return g; }
    createOscillator() { log.osc++; return { type: '', frequency: new Param(), connect() {}, start() {}, stop() {} }; }
    createBuffer(c, n) { return { getChannelData: () => new Float32Array(n) }; }
    createBufferSource() { log.osc++; return { connect() {}, start() {}, stop() {} }; }
    resume() { return Promise.resolve(); }
  }
  return { FakeCtx, log };
}
function fresh() {
  delete require.cache[require.resolve('../sfx.js')];
  globalThis.localStorage = fakeStorage();
  return require('../sfx.js');
}
const NAMES = ['tap','add','error','xp','level','hatch','evolve','drop_common','drop_rare','drop_epic','drop_legendary','delete'];

test('sem AudioContext nunca lança', () => {
  const s = fresh();
  for (const n of NAMES.concat(['inexistente', undefined, null])) assert.doesNotThrow(() => s.play(n));
});
test('toca todos os nomes com contexto falso e ganho master <= 0.15', () => {
  const s = fresh(); const { FakeCtx, log } = makeFake();
  s._setFactory(FakeCtx);
  for (const n of NAMES) assert.strictEqual(s.play(n), true, n);
  assert.strictEqual(log.created, 1);
  assert.ok(s.MASTER_GAIN <= 0.15);
});
test('legendary tem mais notas que common', () => {
  const s = fresh(); const a = makeFake(); const b = makeFake();
  s._setFactory(a.FakeCtx); s.play('drop_common');
  s._setFactory(b.FakeCtx); s.play('drop_legendary');
  assert.ok(b.log.osc > a.log.osc * 3);
});
test('mudo não toca nem cria contexto', () => {
  const s = fresh(); const { FakeCtx, log } = makeFake();
  s._setFactory(FakeCtx); s.setMuted(true);
  assert.strictEqual(s.play('tap'), false);
  assert.strictEqual(log.created, 0);
  assert.strictEqual(s.isMuted(), true);
});
test('persistência do mudo em localStorage', () => {
  const s = fresh(); s.setMuted(true);
  assert.strictEqual(globalThis.localStorage.m['quest-notas-mudo'], '1');
  const st = globalThis.localStorage;
  delete require.cache[require.resolve('../sfx.js')];
  const s2 = require('../sfx.js');
  assert.strictEqual(s2.isMuted(), true);
  s2.setMuted(false);
  assert.strictEqual(st.m['quest-notas-mudo'], '0');
});
test('erros internos do AudioContext são engolidos', () => {
  const s = fresh();
  s._setFactory(class { constructor() { throw new Error('x'); } });
  assert.doesNotThrow(() => s.play('tap'));
  s._setFactory(class { constructor() { this.currentTime = 0; this.state = 'running'; } createGain() { throw new Error('y'); } });
  assert.doesNotThrow(() => s.play('tap'));
});
test('localStorage quebrado não lança', () => {
  const s = fresh();
  globalThis.localStorage = { getItem() { throw new Error('a'); }, setItem() { throw new Error('b'); } };
  assert.doesNotThrow(() => { s.setMuted(true); s.isMuted(); });
});

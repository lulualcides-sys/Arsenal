/* QuestSfx - chiptune sintetizado com WebAudio. Global: QuestSfx. */
(function (root) {
  'use strict';
  var KEY = 'quest-notas-mudo';
  var MASTER = 0.12;
  var ctx = null, master = null, muted = false, factory = null, loaded = false;

  function storage() { try { return root.localStorage || null; } catch (e) { return null; } }
  function load() {
    if (loaded) return; loaded = true;
    try { var s = storage(); muted = !!s && s.getItem(KEY) === '1'; } catch (e) { muted = false; }
  }
  function getFactory() {
    if (factory) return factory;
    return root.AudioContext || root.webkitAudioContext || null;
  }
  function ensure() {
    if (ctx) return ctx;
    var F = getFactory();
    if (!F) return null;
    try {
      ctx = new F();
      master = ctx.createGain();
      master.gain.value = MASTER;
      master.connect(ctx.destination);
    } catch (e) { ctx = null; master = null; }
    return ctx;
  }

  // nota: [freq, dur, tipo, vol, atraso]; freq 0 = ruido
  function tone(c, t0, freq, dur, type, vol, slideTo) {
    var g = c.createGain();
    var o;
    if (type === 'noise') {
      var len = Math.max(1, Math.floor(c.sampleRate * dur));
      var buf = c.createBuffer(1, len, c.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      o = c.createBufferSource(); o.buffer = buf;
    } else {
      o = c.createOscillator(); o.type = type;
      o.frequency.setValueAtTime(freq, t0);
      if (slideTo) o.frequency.linearRampToValueAtTime(slideTo, t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function arp(c, t, notes, step, dur, type, vol) {
    for (var i = 0; i < notes.length; i++) tone(c, t + i * step, notes[i], dur, type, vol);
  }

  var C5 = 523, E5 = 659, G5 = 784, C6 = 1047, E6 = 1319, G6 = 1568;
  var SOUNDS = {
    tap: function (c, t) { tone(c, t, 880, 0.05, 'square', 0.5); },
    add: function (c, t) { arp(c, t, [C5, G5], 0.06, 0.09, 'square', 0.5); },
    error: function (c, t) { tone(c, t, 200, 0.12, 'square', 0.6); tone(c, t + 0.1, 140, 0.18, 'square', 0.6); },
    xp: function (c, t) { arp(c, t, [660, 880, 1100], 0.05, 0.07, 'triangle', 0.7); },
    level: function (c, t) {
      arp(c, t, [C5, E5, G5, C6], 0.09, 0.14, 'square', 0.5);
      tone(c, t + 0.4, C6, 0.35, 'triangle', 0.7);
    },
    hatch: function (c, t) {
      tone(c, t, 0, 0.06, 'noise', 0.5); tone(c, t + 0.12, 0, 0.06, 'noise', 0.5);
      arp(c, t + 0.25, [C5, G5, C6, E6], 0.08, 0.12, 'triangle', 0.7);
    },
    evolve: function (c, t) {
      tone(c, t, 300, 0.4, 'triangle', 0.6, 900);
      arp(c, t + 0.45, [C5, E5, G5, C6, E6, G6], 0.08, 0.14, 'square', 0.45);
      tone(c, t + 1.0, G6, 0.4, 'triangle', 0.7);
    },
    drop_common: function (c, t) { arp(c, t, [E5, G5], 0.07, 0.1, 'square', 0.45); },
    drop_rare: function (c, t) { arp(c, t, [E5, G5, C6], 0.07, 0.12, 'square', 0.5); },
    drop_epic: function (c, t) {
      arp(c, t, [C5, E5, G5, C6, E6], 0.07, 0.13, 'square', 0.5);
      tone(c, t + 0.4, E6, 0.3, 'triangle', 0.6);
    },
    drop_legendary: function (c, t) {
      tone(c, t, 200, 0.3, 'triangle', 0.6, 600);
      arp(c, t + 0.3, [C5, E5, G5, C6, E6, G6, C6, G6], 0.07, 0.14, 'square', 0.5);
      arp(c, t + 0.3, [C5 / 2, E5 / 2, G5 / 2, C5, E5, G5, C5, G5], 0.07, 0.14, 'triangle', 0.6);
      tone(c, t + 0.95, G6, 0.2, 'noise', 0.15);
      [C5, E5, G5, C6].forEach(function (f) { tone(c, t + 0.95, f * 2, 0.7, 'triangle', 0.4); });
    },
    'delete': function (c, t) { tone(c, t, 400, 0.18, 'square', 0.5, 120); }
  };

  var api = {
    play: function (name) {
      try {
        load();
        if (muted) return false;
        var fn = SOUNDS[name];
        if (!fn) return false;
        var c = ensure();
        if (!c) return false;
        if (c.state === 'suspended' && c.resume) { var p = c.resume(); if (p && p.catch) p.catch(function () {}); }
        fn(c, c.currentTime + 0.01);
        return true;
      } catch (e) { return false; }
    },
    setMuted: function (b) {
      load(); muted = !!b;
      try { var s = storage(); if (s) s.setItem(KEY, muted ? '1' : '0'); } catch (e) {}
    },
    isMuted: function () { load(); return muted; },
    names: function () { return Object.keys(SOUNDS); },
    // para testes
    _setFactory: function (F) { factory = F; ctx = null; master = null; loaded = false; },
    MASTER_GAIN: MASTER
  };

  root.QuestSfx = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));

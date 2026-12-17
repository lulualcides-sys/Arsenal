/* Quest Notas — animações em pixel art (canvas 2D, sem dependências).
 * Pixels nítidos: imageSmoothingEnabled=false e posições inteiras.
 * Efeitos prontos: assets/fx (PVFX Foundry, CC0). Criaturas e itens: ver assets/LICENSES.md. */
(function (root) {
  'use strict';

  // ---------- funções puras (testáveis em Node) ----------
  const clamp01 = x => Math.max(0, Math.min(1, x));
  const ease = {
    outCubic: t => 1 - Math.pow(1 - t, 3),
    inOutQuad: t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
    outBounce: t => {
      const n = 7.5625, d = 2.75;
      if (t < 1 / d) return n * t * t;
      if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
      if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
      return n * (t -= 2.625 / d) * t + 0.984375;
    },
  };
  /** Respiração ancorada nos pés: estica/achata e sobe 0–1,5 px. t em ms. */
  function breath(t, period = 1800) {
    const s = Math.sin((t / period) * Math.PI * 2);
    return { sx: 1 - 0.025 * s, sy: 1 + 0.04 * s, bob: Math.round(-1.5 * (s * 0.5 + 0.5)) };
  }
  /** Quadro de um efeito após `elapsed` ms; null quando acabou (efeitos sem loop). */
  function fxFrame(def, elapsed) {
    const total = def.frames.reduce((a, f) => a + f[4], 0);
    let t = def.loop === 'loop' ? elapsed % total : elapsed;
    if (t >= total) return null;
    for (const f of def.frames) { if (t < f[4]) return f; t -= f[4]; }
    return def.frames[def.frames.length - 1];
  }
  /** Ovo balançando: amplitude cresce até 1 (para chocar). p em 0..1 → ângulo em radianos. */
  function wobble(p, t) { return Math.sin(t / 55) * 0.22 * ease.inOutQuad(clamp01(p)); }
  /** Queda com quique: p em 0..1 → deslocamento vertical (0 = chão, negativo = acima). */
  function dropY(p, height) { return -height * (1 - ease.outBounce(clamp01(p))); }

  const RARITY = {
    common:    { color: '#c8d0e0', label: 'Comum',    hue: 0,   burst: 'gem-pickup' },
    rare:      { color: '#4fa3ff', label: 'Raro',     hue: 0,   burst: 'star-burst-pickup' },
    epic:      { color: '#b06cff', label: 'Épico',    hue: 70,  burst: 'arcane-burst' },
    legendary: { color: '#ffc83d', label: 'Lendário', hue: 160, burst: 'firework-burst' },
  };

  // ---------- carregamento ----------
  const cache = new Map();
  function loadImg(src) {
    if (!cache.has(src)) cache.set(src, new Promise((ok, no) => {
      const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('falha ao carregar ' + src)); i.src = src;
    }));
    return cache.get(src);
  }
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // ---------- palco ----------
  class Stage {
    constructor(canvas, opts = {}) {
      this.cv = canvas; this.ctx = canvas.getContext('2d');
      this.bg = opts.bg || null; this.fxBase = opts.fxBase || 'assets/fx/';
      this.fxDefs = null; this.actors = []; this.shake = 0; this.last = performance.now();
      const loop = now => { this.tick(now); this.raf = requestAnimationFrame(loop); };
      this.raf = requestAnimationFrame(loop);
    }
    async init() { this.fxDefs = await (await fetch(this.fxBase + 'fx.json')).json(); return this; }
    /** Ator: { draw(ctx, age_ms), dead? }. Idade é mantida pelo palco. */
    add(actor) { actor.age = 0; this.actors.push(actor); return actor; }
    tick(now) {
      const dt = Math.min(64, now - this.last); this.last = now;
      const { ctx, cv } = this;
      ctx.imageSmoothingEnabled = false; ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.save();
      if (this.shake > 0) {
        ctx.translate(Math.round((Math.random() - 0.5) * this.shake), Math.round((Math.random() - 0.5) * this.shake));
        this.shake = Math.max(0, this.shake - dt * 0.04);
      }
      if (this.bg) ctx.drawImage(this.bg, 0, 0, cv.width, cv.height);
      for (const a of this.actors) { a.age += dt; a.draw(ctx, a.age); }
      ctx.restore();
      this.actors = this.actors.filter(a => !a.dead);
    }

    /** Criatura com respiração. Retorna o ator; ajuste .img, .flash (0-1), .hidden, .rot, .scaleMul. */
    creature(img, x, y, scale = 2) {
      const c = {
        img, x, y, scale, flash: 0, hidden: false, rot: 0, scaleMul: 1, breathing: true,
        draw(ctx, age) {
          if (this.hidden || !this.img) return;
          const b = this.breathing && !this.img._noBreath ? breath(age) : { sx: 1, sy: 1, bob: 0 };
          const sc = this.img._scale || this.scale; // imagens vivas (PMD) trazem a própria escala
          const w = this.img.width * sc * this.scaleMul, h = this.img.height * sc * this.scaleMul;
          ctx.save();
          ctx.translate(Math.round(this.x), Math.round(this.y + b.bob * sc + (this.img._dy || 0))); // pés = (x,y)
          if (this.rot) ctx.rotate(this.rot);
          ctx.scale(b.sx, b.sy);
          ctx.drawImage(this.img, Math.round(-w / 2), Math.round(-h), w, h);
          if (this.flash > 0) { // silhueta branca por cima
            const o = this._sil(this.img);
            ctx.globalAlpha = clamp01(this.flash);
            ctx.drawImage(o, Math.round(-w / 2), Math.round(-h), w, h);
            ctx.globalAlpha = 1;
          }
          ctx.restore();
        },
        _sil(img) {
          if (this._silSrc === img && !img._anim && !img._live) return this._silCv;
          const o = document.createElement('canvas'); o.width = img.width; o.height = img.height;
          const g = o.getContext('2d'); g.drawImage(img, 0, 0);
          g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, o.width, o.height);
          this._silSrc = img; this._silCv = o; return o;
        },
      };
      return this.add(c);
    }

    /** Efeito de assets/fx; (x,y) é o ponto onde o pivô do efeito pousa. Resolve ao terminar. */
    async fx(name, x, y, scale = 2, { hue = 0, alpha = 1, ms = 0, tint = '' } = {}) {
      const def = this.fxDefs[name]; if (!def) return;
      let img = await loadImg(this.fxBase + def.sheet);
      if (tint) {
        const k = name + '|' + tint, C = this._tints || (this._tints = {});
        if (!C[k]) { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = tint; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'destination-in'; g.drawImage(img, 0, 0); C[k] = c; }
        img = C[k];
      }
      return new Promise(res => this.add({
        draw(ctx, age) {
          const f = ms && age >= ms ? null : fxFrame(def, age);
          if (!f) { this.dead = true; res(); return; }
          if (hue) ctx.filter = `hue-rotate(${hue}deg)`;
          ctx.globalAlpha = alpha;
          ctx.drawImage(img, f[0], f[1], f[2], f[3],
            Math.round(x - def.pivot[0] * scale), Math.round(y - def.pivot[1] * scale), f[2] * scale, f[3] * scale);
          ctx.globalAlpha = 1; ctx.filter = 'none';
        },
      }));
    }

    /** Texto flutuante que sobe e some (ex.: "+25 XP"). */
    floatText(text, x, y, { color = '#ffe14d', size = 14, ms = 1100, rise = 28 } = {}) {
      return new Promise(res => this.add({
        draw(ctx, age) {
          const p = clamp01(age / ms); if (p >= 1) { this.dead = true; res(); return; }
          ctx.save();
          ctx.font = `bold ${size}px ui-monospace, Menlo, Consolas, monospace`; ctx.textAlign = 'center';
          ctx.globalAlpha = p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3;
          const yy = Math.round(y - rise * ease.outCubic(p));
          ctx.lineWidth = 4; ctx.strokeStyle = '#1a1830'; ctx.strokeText(text, Math.round(x), yy);
          ctx.fillStyle = color; ctx.fillText(text, Math.round(x), yy);
          ctx.restore();
        },
      }));
    }

    /** Barra de XP animada; retorna objeto com .set(frac) e .value. */
    xpBar(x, y, w, h = 8) {
      const bar = {
        value: 0, target: 0, set(f) { this.target = clamp01(f); }, jump(f) { this.value = this.target = clamp01(f); },
        draw(ctx, age) {
          this.value += (this.target - this.value) * 0.12;
          ctx.fillStyle = '#1a1830'; ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
          ctx.fillStyle = '#3a3566'; ctx.fillRect(x, y, w, h);
          ctx.fillStyle = '#7dff6b'; ctx.fillRect(x, y, Math.round(w * this.value), h);
          ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x, y, Math.round(w * this.value), 2);
        },
      };
      return this.add(bar);
    }

    // ---------- sequências ----------
    /** Ovo balança, racha em flash branco e a criatura nasce. */
    async hatch(creature, eggImg, babyImg) {
      creature.img = eggImg; creature.breathing = false; creature.hidden = false;
      const t0 = performance.now(), D = 1700;
      while (performance.now() - t0 < D) {
        const p = (performance.now() - t0) / D;
        creature.rot = wobble(p, performance.now()); creature.flash = p > 0.8 ? (p - 0.8) * 3 : 0;
        await sleep(16);
      }
      creature.rot = 0; creature.flash = 1; this.shake = 6;
      this.fx('polymorph-poof', creature.x, creature.y - 8, 2);
      this.fx('radiant-burst', creature.x, creature.y - 30, 2);
      await sleep(220);
      creature.img = babyImg; creature.breathing = true; creature.scaleMul = 0.6;
      const t1 = performance.now();
      while (performance.now() - t1 < 500) {
        const p = clamp01((performance.now() - t1) / 500);
        creature.scaleMul = 0.6 + 0.4 * ease.outBounce(p); creature.flash = 1 - p; await sleep(16);
      }
      creature.scaleMul = 1; creature.flash = 0;
      this.fx('happy-sparkles', creature.x, creature.y - 10, 2, { ms: 900 });
    }

    /** Evolução: treme, pulsa em branco, brilho cresce, troca de sprite com explosão. */
    async evolve(creature, nextImg) {
      creature.breathing = false;
      const t0 = performance.now(), D = 2000;
      this.fx('power-up-aura', creature.x, creature.y - 8, 3, { alpha: 0.35, ms: D + 100 });
      while (performance.now() - t0 < D) {
        const p = (performance.now() - t0) / D, t = performance.now();
        creature.x += Math.sin(t / 25) * (1 + 3 * p) * 0.6 - (creature._dx || 0); creature._dx = Math.sin(t / 25) * (1 + 3 * p) * 0.6;
        creature.flash = 0.5 + 0.5 * Math.sin(t / (120 - 80 * p)) * (0.4 + 0.6 * p);
        creature.scaleMul = 1 + 0.06 * Math.sin(t / 90) * p;
        if (Math.random() < 0.04 + 0.1 * p) this.fx('star-burst-pickup', creature.x + (Math.random() - .5) * 90, creature.y - 20 - Math.random() * 70, 1.5);
        await sleep(16);
      }
      creature.x -= creature._dx || 0; creature._dx = 0; creature.scaleMul = 1;
      this.shake = 10;
      creature.flash = 1; await sleep(120);
      creature.img = nextImg;
      this.fx('polymorph-poof', creature.x, creature.y - 10, 3);
      this.fx('radiant-burst', creature.x, creature.y - 40, 3);
      this.fx('holy-nova', creature.x, creature.y - 8, 2, { alpha: 0.9 });
      const t1 = performance.now();
      while (performance.now() - t1 < 700) {
        const p = clamp01((performance.now() - t1) / 700); creature.flash = 1 - ease.outCubic(p);
        creature.scaleMul = 0.8 + 0.2 * ease.outBounce(p); await sleep(16);
      }
      creature.flash = 0; creature.scaleMul = 1; creature.breathing = true;
      this.fx('happy-sparkles', creature.x, creature.y - 10, 2, { ms: 900 });
    }

    /** Ganho de XP: texto sobe e a barra enche. */
    async xp(amount, x, y, bar, frac) {
      this.fx('heal-plus', x, y + 6, 1.5, { hue: 90 });
      this.floatText('+' + amount + ' XP', x, y);
      if (bar) bar.set(frac);
    }

    /** Subiu de nível. */
    async levelUp(creature, level) {
      this.fx('level-up', creature.x, creature.y + 4, 3);
      this.fx('combo-flash', creature.x, creature.y - 40, 3);
      await sleep(250);
      return this.floatText('NÍVEL ' + level + '!', creature.x, creature.y - 100, { color: '#7dff6b', size: 20, ms: 1500, rise: 34 });
    }

    /** Item cai do alto com quique; brilho e explosão conforme a raridade. */
    async dropItem(img, x, groundY, rarity = 'common', scale = 3) {
      const R = RARITY[rarity], H = 120, D = 900;
      const it = this.add({
        y: -H, glow: 0,
        draw(ctx, age) {
          const p = clamp01(age / D), dy = dropY(p, H);
          const w = img.width * scale, h = img.height * scale;
          const cx = Math.round(x), cy = Math.round(groundY + dy);
          if (this.glow > 0) { // halo da cor da raridade
            const g = ctx.createRadialGradient(cx, cy - h / 2, 2, cx, cy - h / 2, w * 1.3);
            g.addColorStop(0, R.color + 'cc'); g.addColorStop(1, R.color + '00');
            ctx.fillStyle = g; ctx.globalAlpha = this.glow; ctx.fillRect(cx - w * 2, cy - h * 2, w * 4, h * 3); ctx.globalAlpha = 1;
          }
          ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(cx - Math.round(w * .35), groundY - 2, Math.round(w * .7), 4); // sombra
          ctx.drawImage(img, Math.round(cx - w / 2), cy - h, w, h);
        },
      });
      if (rarity !== 'common') this.fx('loot-beam', x, groundY, 2, { hue: R.hue });
      await sleep(D * 0.55);
      it.glow = 1; this.fx(R.burst, x, groundY - 12, 2);
      if (rarity === 'legendary') { this.shake = 6; this.fx('card-reveal-flash', x, groundY, 2); }
      this.floatText(R.label.toUpperCase(), x, groundY - img.height * scale - 10, { color: R.color, size: 13 });
      return it;
    }
  }

  root.QuestAnim = { ease, clamp01, breath, fxFrame, wobble, dropY, RARITY, loadImg, sleep, Stage };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.QuestAnim;
})(typeof window !== 'undefined' ? window : globalThis);

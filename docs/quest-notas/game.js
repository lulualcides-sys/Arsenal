/* Quest Notas — QuestGame: palco, criatura, barra de XP e sequências de animação. */
(function (root) {
  'use strict';
  let A, L, stage, cv, manifest, store, me, bar, egg, bgs = {}, sprites = {}, items = {};
  let queue = Promise.resolve(), pending = 0, dirty = false, ready = false;
  const reduced = () => !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const sfx = n => { try { if (root.QuestSfx && root.QuestSfx.play) root.QuestSfx.play(n); } catch (e) { /* mudo */ } };
  const base = 'assets/', HOME = 240;
  const cdir = () => (manifest.paths && manifest.paths.creatures) || base + 'creatures/';
  const idir = () => (manifest.paths && manifest.paths.items) || base + 'items/';
  const frac = s => Math.max(0, Math.min(1, s.xp / L.xpToNext(s.level)));
  const line = s => manifest.creatures.lines[s.line == null ? 0 : s.line];
  // Sprites animados. Preferência: PMD SpriteCollab (idle/walk/attack/hurt, tempos do AnimData.xml, como no Torre 2);
  // senão GIF idle do Black/White; senão imagem estática.
  const animCache = {};
  // Escala por altura real da espécie (manifest.creatures.sizes = {alvo em px, altura do conteúdo}); null no tema padrão.
  const sizeScale = (file, estatico) => { const z = manifest.creatures.sizes && manifest.creatures.sizes[file]; return z ? z.target / ((estatico && z.sh) || z.ch) : null; }; // estatico: sprite BW (outra escala em px que o PMD)
  async function petImg(file) {
    const pmd = manifest.creatures.pmd && manifest.creatures.pmd[file];
    const meta = manifest.creatures.anim && manifest.creatures.anim[file];
    if ((!pmd && !meta) || reduced()) { const im = await A.loadImg(cdir() + file); const z = sizeScale(file, true); if (z) im._scale = z; return im; }
    if (animCache[file]) return animCache[file];
    const c = document.createElement('canvas'); c._live = true;
    if (pmd) {
      c.width = pmd.cw; c.height = pmd.ch; c._noBreath = true; c._scale = sizeScale(file) || pmd.scale; c._dy = Math.round(0.2 * pmd.ch * c._scale + Math.max(0, (pmd.gap || 0) * c._scale - 14)); // voadores: no máx. 14 px acima do chão
      c._pmd = { meta: pmd, sheet: await A.loadImg(cdir() + 'pmd/' + pmd.sheet), action: 'idle', t0: performance.now(), last: '' };
    } else {
      c.width = meta.w; c.height = meta.h; { const z = sizeScale(file, true); if (z) c._scale = z; }
      c._anim = { meta, sheet: await A.loadImg(cdir() + meta.sheet), total: meta.seq.reduce((a, q) => a + q[1], 0), t0: performance.now(), last: -1 };
    }
    stepAnim(c); return (animCache[file] = c);
  }
  function setAction(c, name) { if (c && c._pmd && c._pmd.meta.actions[name]) { c._pmd.action = name; c._pmd.t0 = performance.now(); c._pmd.last = ''; stepAnim(c); } }
  function actionDone(c, name) { const q = c._pmd.meta.actions[name].seq; return performance.now() - c._pmd.t0 >= q.reduce((a, x) => a + x[1], 0); }
  function stepAnim(c) {
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    if (c._pmd) {
      const P = c._pmd, act = P.meta.actions[P.action], total = act.seq.reduce((a, q) => a + q[1], 0);
      let t = performance.now() - P.t0; t = (P.action === 'attack' || P.action === 'hurt') ? Math.min(t, total - 1) : t % total;
      let q = act.seq[act.seq.length - 1]; for (const f of act.seq) { if (t < f[1]) { q = f; break; } t -= f[1]; }
      const key = P.action + ':' + q[0]; if (P.last === key) return; P.last = key;
      g.clearRect(0, 0, c.width, c.height);
      g.drawImage(P.sheet, q[0] * P.meta.cw, act.row * P.meta.ch, P.meta.cw, P.meta.ch, 0, 0, c.width, c.height); return;
    }
    const a = c._anim; let t = (performance.now() - a.t0) % a.total, q = a.meta.seq[a.meta.seq.length - 1];
    for (const f of a.meta.seq) { if (t < f[1]) { q = f; break; } t -= f[1]; }
    if (a.last === q[0]) return; a.last = q[0];
    g.clearRect(0, 0, c.width, c.height);
    g.drawImage(a.sheet, q[0] * a.meta.w, 0, a.meta.w, a.meta.h, 0, 0, a.meta.w, a.meta.h);
  }
  const sprite = (s, st) => { const l = line(s); return petImg(l.stages[Math.max(0, Math.min(st, l.stages.length - 1))]); };
  const stageOf = s => L.stageFor(s.level, line(s).stages.length, s.hatched);
  async function bgImg(id) {
    const d = L.BACKGROUNDS.find(b => b.id === id) || L.BACKGROUNDS[0];
    if (!bgs[d.file]) bgs[d.file] = A.loadImg(base + 'backgrounds/' + d.file);
    return bgs[d.file];
  }
  function itemImg(drop) {
    const it = drop.item, f = typeof it === 'string' ? it : (it && it.file);
    if (!f) return Promise.reject(new Error('item sem arquivo'));
    return A.loadImg(idir() + f);
  }

  async function applyState() {
    const s = store.get();
    stage.bg = await bgImg(s.bg);
    me.rot = 0; me.flash = 0; me.scaleMul = 1; me.hidden = false;
    if (!s.hatched || s.line == null) { me.img = egg; me.breathing = false; }
    else { me.img = await sprite(s, stageOf(s)); me.breathing = true; setAction(me.img, 'idle'); }
    bar.jump(frac(s));
  }


  /** Toque no pet: pulinho com corações/brilho; a cada 4º toque ele dá o golpe do seu tipo. */
  let taps = 0;
  async function poke() {
    if (pending || !me || !me.img || me.hidden) return;
    pending++;
    try {
      taps++; sfx('tap');
      const y0 = me.y, was = me.breathing;
      if (me.img === egg) { // ovo: balança
        const t0 = performance.now(); while (performance.now() - t0 < 500) { me.rot = Math.sin((performance.now() - t0) / 45) * 0.2 * (1 - (performance.now() - t0) / 500); await A.sleep(16); } me.rot = 0;
      } else if (taps % 4 === 0 && !reduced()) {
        pending--; try { await attack('medium'); } finally { pending++; }
      } else {
        me.breathing = false;
        stage.fx('heal-plus', me.x, y0 - Math.round(me.img.height * (me.img._scale || 2) * 0.62), 3, { tint: '#ff5ec8', ms: 900 });
        stage.fx('happy-sparkles', me.x, y0 - 10, 2, { tint: '#ffd1f0', ms: 700 });
        if (!reduced()) {
          for (let k = 0; k < 2; k++) {
            const t0 = performance.now(), D = 260;
            for (;;) { const p = Math.min(1, (performance.now() - t0) / D); me.y = Math.round(y0 - 24 * Math.sin(p * Math.PI)); if (p >= 1) break; await A.sleep(16); }
          }
        }
        me.y = y0; me.breathing = was;
      }
    } finally {
      pending--;
      if (!pending && dirty) { dirty = false; try { await applyState(); } catch (e) { /* ignora */ } }
    }
  }
  function hitPet(ev) {
    if (!me || !me.img || me.hidden) return false;
    const r = cv.getBoundingClientRect(), sx = cv.width / r.width, sy = cv.height / r.height;
    const x = (ev.clientX - r.left) * sx, y = (ev.clientY - r.top) * sy;
    const sc = me.img._scale || me.scale || 2, w = me.img.width * sc, h = me.img.height * sc, dy = me.img._dy || 0;
    return Math.abs(x - me.x) < Math.max(40, w / 2) && y > me.y + dy - Math.max(70, h) && y < me.y + 24;
  }

  async function init(o) {
    A = root.QuestAnim; L = root.QuestLogic;
    cv = o.canvas; manifest = o.manifest; store = o.store;
    cv.style.imageRendering = 'pixelated';
    const s = store.get();
    stage = await new A.Stage(cv, { bg: await bgImg(s.bg) }).init();
    egg = await A.loadImg(cdir() + manifest.creatures.egg.file);
    me = stage.creature(egg, 240, 232, 2);
    stage.add({ draw() { if (me && me.img && (me.img._anim || me.img._pmd)) stepAnim(me.img); } });
    wander();
    cv.style.cursor = 'pointer'; cv.addEventListener('pointerdown', ev => { if (hitPet(ev)) poke(); });
    bar = stage.xpBar(160, 250, 160, 8);
    ready = true;
    await applyState();
  }

  function refresh() {
    if (!ready) return Promise.resolve();
    if (pending) { dirty = true; return Promise.resolve(); } // aplica ao fim da fila
    return applyState();
  }

  // anim.js deixa vivos o aura em loop (evolução) e o item/halo (drop): remove atores novos ao fim.
  const snap = () => new Set(stage.actors);
  const sweep = (before, keep) => { for (const a of stage.actors) if (!before.has(a) && a !== keep) a.dead = true; };

  /** Passeio ocioso (como o Walk do Torre 2): de tempos em tempos o pet anda um pouco e volta. */
  async function wander() {
    if (reduced()) return;
    for (;;) {
      await A.sleep(7000 + Math.random() * 6000);
      if (pending || !me || !me.img || !me.img._pmd || me.hidden) continue;
      const x0 = HOME, dir = Math.random() < 0.5 ? 1 : -1, d = 46 * dir;
      const go = async (to, act) => {
        const img0 = me.img; setAction(me.img, act); const from = me.x, t0 = performance.now(), ms = 900;
        for (;;) { if (pending || !me.img || me.img !== img0 || !me.img._pmd) return false; const p = Math.min(1, (performance.now() - t0) / ms); me.x = Math.round(from + (to - from) * p); if (p >= 1) return true; await A.sleep(16); }
      };
      const ok = (await go(x0 + d, dir > 0 ? 'walkR' : 'walkL')) && (await go(x0, dir > 0 ? 'walkL' : 'walkR'));
      if (me.img && me.img._pmd) { if (!pending) me.x = HOME; setAction(me.img, 'idle'); }
    }
  }
  const FX_BY_DIFF = { easy: 'star-burst-pickup', medium: 'arcane-burst', hard: 'radiant-burst', epic: 'firework-burst' };
  // Efeito do golpe por tipo do Pokémon: [efeito, rotação de matiz]. Tamanho cresce com a dificuldade.
  const TYPE_FX = { fire: ['power-up-aura', 0, ''], water: ['radiant-burst', 0, '#3a8bff'], ice: ['radiant-burst', 0, '#8ff0ff'], electric: ['star-burst-pickup', 0, '#ffe14d'],
    grass: ['arcane-burst', 0, '#4cd964'], bug: ['arcane-burst', 0, '#a8d02a'], poison: ['polymorph-poof', -60, ''], dragon: ['polymorph-poof', -60, ''], ghost: ['polymorph-poof', -60, ''], dark: ['polymorph-poof', -60, ''],
    psychic: ['arcane-burst', 0, '#ff5ec8'], fairy: ['arcane-burst', 0, '#ffb6e6'], fighting: ['firework-burst', 0, '#ff6a3d'], normal: ['firework-burst', 0, ''], flying: ['arcane-burst', 0, '#a6d4ff'],
    rock: ['firework-burst', 0, '#b08a55'], ground: ['firework-burst', 0, '#c9a24a'], steel: ['radiant-burst', 0, '#b8c2cc'] };
  const DIFF_SCALE = { easy: 2, medium: 2.5, hard: 3, epic: 3.5 };
  function hitFx(diff) {
    const file = (store.get().line != null) && manifest.creatures.lines[store.get().line].stages[Math.max(0, Math.min(stageOf(store.get()), manifest.creatures.lines[store.get().line].stages.length - 1))];
    const t = manifest.creatures.types && manifest.creatures.types[file], e = t && TYPE_FX[t[0]];
    return e ? { name: e[0], hue: e[1], tint: e[2], scale: DIFF_SCALE[diff] || 2 } : { name: FX_BY_DIFF[diff] || FX_BY_DIFF.easy, hue: 0, scale: 2.5 };
  }
  /** Investida do pet ao concluir: recua, avança, golpe com efeito pela dificuldade e volta. */
  async function attack(diff) {
    const x0 = HOME, y0 = me.y, was = me.breathing; me.x = HOME; me.breathing = false; setAction(me.img, 'attack');
    const tween = async (from, to, ms) => { const t0 = performance.now(); for (;;) { const p = Math.min(1, (performance.now() - t0) / ms); me.x = Math.round(x0 + from + (to - from) * A.ease.outCubic(p)); if (p >= 1) break; await A.sleep(16); } };
    await tween(0, -14, 140); await tween(-14, 64, 110);
    stage.shake = 5; me.flash = 0.6; { const h = hitFx(diff); stage.fx(h.name, x0 + 110, y0 - 50, h.scale, { hue: h.hue, tint: h.tint, ms: 900 }); }
    await A.sleep(110); me.flash = 0; await tween(64, 0, 260);
    me.x = x0; me.y = y0; me.breathing = was; setAction(me.img, 'idle');
  }
  /** Pet leva o golpe quando a missão está atrasada: treme e pisca. */
  async function hurt() {
    const x0 = HOME, was = me.breathing; me.x = HOME; me.breathing = false; const t0 = performance.now(); setAction(me.img, 'hurt');
    while (performance.now() - t0 < 420) { const p = (performance.now() - t0) / 420; me.x = Math.round(x0 + Math.sin(p * 40) * 6 * (1 - p)); me.flash = (Math.floor(p * 8) % 2) ? 0.7 : 0; await A.sleep(16); }
    me.x = x0; me.flash = 0; me.breathing = was; setAction(me.img, 'idle');
  }

  /** Encontro selvagem: o bicho aparece, o treinador joga a bola, ela balança 3x e captura (ou ele escapa). */
  async function encounter(enc) {
    const ln = manifest.creatures.lines[enc.line]; if (!ln) return;
    const R = reduced(), wait = ms => A.sleep(R ? Math.min(ms, 150) : ms);
    const file = ln.stages[0], wimg = await petImg(file);
    const name = String(ln.name || 'Pokémon').split(' › ')[0], wy = 232;
    const sc0 = wimg._scale, dy0 = wimg._dy, live = !!(wimg._pmd || wimg._anim);
    const wz = (sc0 || sizeScale(file, true) || 2) * 0.8; wimg._scale = wz; if (dy0) wimg._dy = Math.round(dy0 * 0.8); // perspectiva: selvagem 20% menor, como nos jogos
    const wx = live ? 400 : Math.min(405, Math.round(466 - wimg.width * wz / 2));
    let ball = null; if (enc.ball) { try { ball = await A.loadImg(idir() + enc.ball); } catch (e) { ball = null; } }
    const wild = stage.creature(wimg, wx + 70, wy, 2); wild.flash = 1;
    const b = { x: me.x + 50, y: me.y - 60, rot: 0, vis: false, draw(ctx) {
      if (!this.vis) return; ctx.save(); ctx.translate(Math.round(this.x), Math.round(this.y)); ctx.rotate(this.rot);
      if (ball) ctx.drawImage(ball, -ball.width, -ball.height, ball.width * 2, ball.height * 2);
      else { ctx.fillStyle = '#e8e6ff'; ctx.beginPath(); ctx.arc(0, -8, 9, 0, 7); ctx.fill(); ctx.fillStyle = '#ff5a4d'; ctx.beginPath(); ctx.arc(0, -8, 9, Math.PI, 0); ctx.fill(); ctx.strokeStyle = '#14122a'; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.restore(); } };
    stage.add(b);
    try {
      sfx('drop_rare');
      stage.floatText('Um ' + name + ' selvagem!', 300, 60, { color: '#ffe14d', size: 18, ms: R ? 900 : 1500 });
      const t0 = performance.now(); while (performance.now() - t0 < (R ? 1 : 450)) { const p = Math.min(1, (performance.now() - t0) / 450); wild.x = Math.round(wx + 70 * (1 - A.ease.outCubic(p))); wild.flash = 1 - p; await A.sleep(16); }
      wild.x = wx; wild.flash = 0; await wait(600);
      // arremesso
      b.vis = true; sfx('tap'); const bx0 = b.x, by0 = b.y, by1 = wy - 34;
      if (!R) { const t1 = performance.now(); while (performance.now() - t1 < 520) { const p = Math.min(1, (performance.now() - t1) / 520); b.x = bx0 + (wx - bx0) * p; b.y = by0 + (by1 - by0) * p - 60 * Math.sin(p * Math.PI); b.rot = p * 9; await A.sleep(16); } }
      b.x = wx; b.rot = 0; wild.hidden = true; stage.shake = 4; stage.fx('radiant-burst', wx, wy - 30, 2, { tint: '#ff6a3d', ms: 600 });
      if (!R) { const t2 = performance.now(); while (performance.now() - t2 < 300) { const p = Math.min(1, (performance.now() - t2) / 300); b.y = by1 + (wy - 8 - by1) * A.ease.outBounce(p); await A.sleep(16); } }
      b.y = wy - 8;
      for (let k = 0; k < 3; k++) { await wait(380); sfx('tap'); if (!R) { const t3 = performance.now(); while (performance.now() - t3 < 340) { const p = (performance.now() - t3) / 340; b.rot = Math.sin(p * Math.PI * 2) * 0.45; await A.sleep(16); } } b.rot = 0; }
      await wait(450);
      if (enc.caught) {
        sfx('drop_epic'); for (let k = 0; k < 3; k++) stage.fx('star-burst-pickup', wx + (k - 1) * 28, wy - 36 - k * 8, 2, { ms: 700 });
        stage.floatText('Capturado!', wx, wy - 80, { color: '#7dff6b', size: 18, ms: R ? 900 : 1500 }); await wait(1300);
      } else {
        sfx('error'); b.vis = false; stage.fx('polymorph-poof', wx, wy - 20, 2, { ms: 600 }); wild.hidden = false; wild.flash = 1;
        stage.floatText('Escapou!', wx, wy - 80, { color: '#ff8a8a', size: 18, ms: R ? 900 : 1200 });
        if (!R) { const t4 = performance.now(); while (wild.x < 560) { const dt = performance.now() - t4; wild.flash = Math.max(0, 1 - dt / 250); wild.x += 3 + dt / 60; await A.sleep(16); } } else await wait(600);
      }
    } finally { b.dead = true; wild.dead = true; wimg._scale = sc0; wimg._dy = dy0; }
  }

  async function run(r) {
    const R = reduced(), s = store.get(), aw = r.award || {};
    const after = r.after || { level: s.level, xp: s.xp, stage: stageOf(s) };
    const f = frac(after);
    const wait = ms => A.sleep(R ? Math.min(ms, 150) : ms);
    if (aw.xp > 0 && !R && !r.hatched && me.img !== egg) {
      if (aw.factor != null && aw.factor < 0.6) await hurt(); else await attack((r.task && r.task.diff) || 'easy');
    }
    if (aw.xp > 0) {
      sfx('xp');
      const gained = r.levelsGained > 0;
      if (R) { stage.floatText('+' + aw.xp + ' XP', me.x, me.y - 100, { ms: 700 }); bar.set(gained ? 1 : f); }
      else await stage.xp(aw.xp, me.x, me.y - 100, bar, gained ? 1 : f);
      await wait(700);
    } else {
      stage.floatText('Sem XP', me.x, me.y - 100, { color: '#c8d0e0', ms: R ? 800 : 1100 });
      await wait(900);
    }
    if (r.hatched) {
      const baby = await sprite(s, 0);
      sfx('hatch');
      if (R) { me.img = baby; me.breathing = true; me.flash = 1; await wait(150); me.flash = 0; }
      else await stage.hatch(me, egg, baby);
    } else if (r.evolved) {
      const next = await sprite(s, after.stage);
      sfx('evolve');
      if (R) { me.img = next; me.flash = 1; await wait(150); me.flash = 0; }
      else { const b0 = snap(); await stage.evolve(me, next); await A.sleep(900); sweep(b0); }
    }
    if (r.levelsGained > 0) {
      sfx('level');
      if (bar) { bar.jump(0); bar.set(f); }
      if (R) stage.floatText('NÍVEL ' + after.level + '!', me.x, me.y - 100, { color: '#7dff6b', size: 20, ms: 900 });
      else await stage.levelUp(me, after.level);
      await wait(400);
    }
    if (r.encounter) { try { await encounter(r.encounter); } catch (e) { if (root.console) console.warn('encounter', e); } }
    if (r.drop) {
      const rar = A.RARITY[r.drop.rarity] ? r.drop.rarity : 'common';
      let img = null; try { img = await itemImg(r.drop); } catch (e) { /* sem imagem */ }
      sfx('drop_' + rar);
      if (img) {
        if (R) { stage.floatText(A.RARITY[rar].label.toUpperCase(), 380, 150, { color: A.RARITY[rar].color, ms: 900 }); { const b0 = snap(); await stage.dropItem(img, 380, 238, rar, 3); await A.sleep(500); sweep(b0); } }
        else {
          const b0 = snap(); await stage.dropItem(img, 380, 238, rar, 3);
          await A.sleep(1300); sweep(b0);
        }
      }
    }
  }

  function play(result) {
    if (!ready) return Promise.resolve();
    pending++;
    const p = queue.then(() => run(result || {})).catch(e => { if (root.console) console.warn('QuestGame.play', e); })
      .then(async () => {
        pending--;
        if (!pending && dirty) { dirty = false; try { await applyState(); } catch (e) { /* ignora */ } }
      });
    queue = p;
    return p;
  }

  root.QuestGame = { init, refresh, play, isBusy: () => pending > 0 };
})(window);

/* Quest Notas — QuestGame: palco, criatura, barra de XP e sequências de animação. */
(function (root) {
  'use strict';
  let A, L, stage, cv, manifest, store, me, bar, egg, bgs = {}, sprites = {}, items = {};
  let queue = Promise.resolve(), pending = 0, dirty = false, ready = false;
  const reduced = () => !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const sfx = n => { try { if (root.QuestSfx && root.QuestSfx.play) root.QuestSfx.play(n); } catch (e) { /* mudo */ } };
  const base = 'assets/';
  const cdir = () => (manifest.paths && manifest.paths.creatures) || base + 'creatures/';
  const idir = () => (manifest.paths && manifest.paths.items) || base + 'items/';
  const frac = s => Math.max(0, Math.min(1, s.xp / L.xpToNext(s.level)));
  const line = s => manifest.creatures.lines[s.line == null ? 0 : s.line];
  const sprite = (s, st) => { const l = line(s); return A.loadImg(cdir() + l.stages[Math.max(0, Math.min(st, l.stages.length - 1))]); };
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
    else { me.img = await sprite(s, stageOf(s)); me.breathing = true; }
    bar.jump(frac(s));
  }

  async function init(o) {
    A = root.QuestAnim; L = root.QuestLogic;
    cv = o.canvas; manifest = o.manifest; store = o.store;
    cv.style.imageRendering = 'pixelated';
    const s = store.get();
    stage = await new A.Stage(cv, { bg: await bgImg(s.bg) }).init();
    egg = await A.loadImg(cdir() + manifest.creatures.egg.file);
    me = stage.creature(egg, 240, 232, 2);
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

  async function run(r) {
    const R = reduced(), s = store.get(), aw = r.award || {};
    const after = r.after || { level: s.level, xp: s.xp, stage: stageOf(s) };
    const f = frac(after);
    const wait = ms => A.sleep(R ? Math.min(ms, 150) : ms);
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

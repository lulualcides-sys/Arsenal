'use strict';
// Grava clipes REAIS de gameplay do Pokémon Torre 2 publicado no GitHub Pages.
// Cada clipe: batalha VS CPU com o modo AUTO nativo do jogo (IA joga pelos dois lados).
const {chromium} = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

const BASE = process.env.PT2_URL || 'https://lulualcides-sys.github.io/Pok-mon-torre-2/arena2d/?original=1';
const OUT = path.resolve(process.argv[2] || 'clips');
const SECONDS = Number(process.env.CLIP_SECONDS || 9);
const MATCHUPS = [
  ['charizard', 'blastoise'], ['mewtwo', 'gengar'], ['pikachu', 'onix'],
  ['gyarados', 'venusaur'], ['alakazam', 'machamp'], ['dragonite', 'snorlax'],
  ['koffing', 'buneary'],
];

async function clip(browser, name, fn) {
  const dir = path.join(OUT, name);
  fs.mkdirSync(dir, {recursive: true});
  const ctx = await browser.newContext({viewport: {width: 1280, height: 720},
    recordVideo: {dir, size: {width: 1280, height: 720}}});
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
  let ok = false;
  try { await fn(page); ok = true; } catch (e) { errors.push('FALHOU: ' + String(e).slice(0, 300)); }
  const video = page.video();
  await ctx.close();
  const src = await video.path();
  const dst = path.join(OUT, name + '.webm');
  if (ok) fs.renameSync(src, dst); else fs.rmSync(dir, {recursive: true, force: true});
  fs.rmSync(dir, {recursive: true, force: true});
  console.log(JSON.stringify({clip: name, ok, errors}));
  return ok;
}

async function openGame(page) {
  await page.goto(BASE, {waitUntil: 'domcontentloaded', timeout: 60000});
  await page.waitForFunction(() => window.__pt2Game?.scene.isActive('titulo'), null, {timeout: 60000});
}

(async () => {
  fs.mkdirSync(OUT, {recursive: true});
  const browser = await chromium.launch({headless: true,
    args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--autoplay-policy=no-user-gesture-required']});
  const done = [];
  if (await clip(browser, '00-title', async page => { await openGame(page); await page.waitForTimeout(5000); })) done.push('00-title');
  let i = 1;
  for (const [p1, p2] of MATCHUPS) {
    const name = String(i).padStart(2, '0') + '-' + p1 + '-vs-' + p2;
    const ok = await clip(browser, name, async page => {
      await openGame(page);
      await page.evaluate(([p1, p2]) => {
        const g = window.__pt2Game;
        g.scene.getScene('titulo').scene.start('combate', {modo: 'cpu', p1, p2, mandos: ['tactil', 'pad0'], nivel: 'dificil'});
        // Dentro da página (não depende do polling lento): imortais desde o 1º frame e AUTO assim que a luta começa.
        window.__promo = {auto: false};
        setInterval(() => {
          const s = g.scene.getScene('combate');
          if (!s?.scene.isActive()) return;
          for (const l of s.luchadores || []) { l.inmortal = true; l.energia = 100; }
          if (!window.__promo.auto && s.fase === 'lucha' && s.__torre2AutoMode) {
            s.__torre2AutoMode.zone.emit('pointerdown', {id: 3}, 0, 0, {stopPropagation() {}});
            window.__promo.auto = true;
          }
        }, 50);
      }, [p1, p2]);
      await page.waitForFunction(() => window.__promo.auto, null, {timeout: 60000, polling: 200}).catch(async e => {
        const st = await page.evaluate(() => { const g = window.__pt2Game, s = g.scene.getScene('combate');
          return {ativas: g.scene.getScenes(true).map(x => x.scene.key), fase: s?.fase}; });
        throw new Error(e.message + ' estado=' + JSON.stringify(st));
      });
      const ids = await page.evaluate(() => window.__pt2Game.scene.getScene('combate').luchadores.map(l => l.def?.id));
      console.log(JSON.stringify({pedido: [p1, p2], jogo: ids}));
      if (!ids[0] || !ids[1]) throw new Error('lutadores ausentes');
      await page.waitForTimeout(SECONDS * 1000);
    });
    if (ok) done.push(name);
    i++;
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'clips.json'), JSON.stringify(done, null, 1));
  console.log('CLIPES_OK', done.length, done);
  if (done.length < 3) process.exit(1);
})();

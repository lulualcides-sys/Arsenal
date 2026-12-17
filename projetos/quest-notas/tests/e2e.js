// E2E Quest Notas. Uso: NODE_PATH=$(npm root -g) node tests/e2e.js
// Sobe http.server próprio em porta livre, roda em 360x640 e 412x915, salva capturas em tests/shots/.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path'), net = require('net');
const ROOT = path.resolve(__dirname, '..');
const SHOTS = path.join(__dirname, 'shots');
fs.mkdirSync(SHOTS, { recursive: true });
const results = [];
const check = (n, ok, d = '') => { results.push({ n, ok: !!ok, d }); console.log((ok ? 'OK    ' : 'FALHA ') + n + (d ? ' — ' + d : '')); };
const freePort = () => new Promise(r => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });

async function run(browser, base, vp, tag) {
  const ctx = await browser.newContext({ viewport: vp, hasTouch: true, serviceWorkers: 'allow' });
  // determinismo: Math.random com semente fixa
  await ctx.addInitScript(() => { let s = 12345; Math.random = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296; });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  page.on('dialog', d => d.accept());
  const shot = n => page.screenshot({ path: path.join(SHOTS, `${tag}-${n}.png`) });
  const T = `[${tag}] `;
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('quest-notas-v1') || 'null'));

  await page.goto(base + '/index.html', { waitUntil: 'load' });
  await page.waitForSelector('#stage', { timeout: 10000 });
  // sem overflow horizontal
  check(T + 'sem scroll horizontal', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  // escolha de linha
  const dlg = page.locator('dialog[open]');
  await dlg.waitFor({ timeout: 10000 }).catch(() => {});
  check(T + 'seletor de linha aparece no 1º acesso', await dlg.count() > 0);
  await shot('01-starter');
  const opts = dlg.locator('button');
  const nopts = await opts.count();
  check(T + 'diálogo oferece 7 linhas', nopts >= 7, 'botões=' + nopts);
  await opts.first().click();
  await page.waitForTimeout(500);
  let st = await state();
  check(T + 'linha escolhida gravada', st && st.line === 0, JSON.stringify(st && st.line));
  await shot('02-egg');

  // criar tarefa
  await page.click('nav [data-tab="tasks"]');
  const tab = page.locator('#tab-tasks');
  const text = tab.locator('input[type=text], input:not([type]), textarea').first();
  await text.fill('Estudar para a prova de matemática hoje');
  await page.waitForTimeout(200);
  await shot('03-form');
  await tab.locator('form button[type=submit], form button:has-text("Adicionar"), form button:has-text("Criar")').first().click();
  await page.waitForTimeout(400);
  st = await state();
  check(T + 'tarefa criada', st && st.tasks.length === 1, 'tasks=' + (st && st.tasks.length));
  await shot('04-lista');

  // concluir (xp pode ser 0 por "rápido": adiantamos o relógio guardando createdAt no passado)
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('quest-notas-v1')); s.tasks.forEach(t => t.createdAt -= 3 * 3600e3); localStorage.setItem('quest-notas-v1', JSON.stringify(s)); });
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#stage');
  await page.click('nav [data-tab="tasks"]').catch(() => {});
  await tab.locator('[aria-label*="oncluir" i], button:has-text("✔"), button:has-text("✓")').first().click();
  await page.waitForTimeout(300);
  await shot('05-animando');
  await page.waitForTimeout(6000);
  st = await state();
  check(T + 'tarefa concluída (doneAt)', st && st.tasks[0] && st.tasks[0].doneAt, '');
  check(T + 'XP/chocar após concluir', st && (st.hatched || st.xp > 0 || st.level > 1), `hatched=${st && st.hatched} xp=${st && st.xp} lv=${st && st.level}`);
  check(T + 'drop registrado em owned ou sem XP', st && (Object.keys(st.owned).length > 0 || st.tasks[0].xpGained === 0), 'owned=' + (st && Object.keys(st.owned).length));
  await shot('06-pos-conclusao');

  // estante
  await page.click('nav [data-tab="shelf"]');
  await page.waitForTimeout(500);
  await shot('07-estante');
  check(T + 'estante visível', await page.locator('#tab-shelf').isVisible());
  const imgs = await page.locator('#tab-shelf img').count();
  check(T + 'estante tem imagens, paginada (<300)', imgs > 0 && imgs < 300, 'imgs=' + imgs);

  // pet / exportar / importar
  await page.click('nav [data-tab="pet"]');
  await page.waitForTimeout(300);
  await shot('08-pet');
  const exp = await page.evaluate(() => (typeof QuestStore !== 'undefined') ? QuestStore.exportJSON() : null);
  check(T + 'exportJSON válido', exp && JSON.parse(exp).v === 1);
  const fileIn = page.locator('#tab-pet input[type=file]');
  if (await fileIn.count()) {
    const f = path.join(SHOTS, `${tag}-backup.json`);
    const modified = JSON.parse(exp); modified.name = 'Importado';
    fs.writeFileSync(f, JSON.stringify(modified));
    await fileIn.setInputFiles(f);
    await page.waitForTimeout(500);
    st = await state();
    check(T + 'importar aplica estado', st && st.name === 'Importado', st && st.name);
    // importação inválida não corrompe
    fs.writeFileSync(f, '{"v":1,"__proto__":{"x":1},"level":"x"}');
    await fileIn.setInputFiles(f);
    await page.waitForTimeout(400);
    st = await state();
    check(T + 'importação inválida preserva estado', st && st.name === 'Importado');
  } else check(T + 'input file de importação existe', false, 'sem #tab-pet input[type=file]');

  // persistência
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('#stage');
  const st2 = await state();
  check(T + 'recarregar mantém estado', st2 && st2.name === 'Importado' && st2.line === 0);
  check(T + 'sem diálogo de início após recarregar', (await page.locator('dialog[open]').count()) === 0);

  // offline
  await page.waitForTimeout(1500);
  const sw = await page.evaluate(async () => { const r = await navigator.serviceWorker?.getRegistration(); return !!(r && (r.active || r.waiting)); }).catch(() => false);
  check(T + 'service worker ativo', sw);
  await ctx.setOffline(true);
  await page.reload({ waitUntil: 'load' }).catch(e => errs.push('offline reload: ' + e.message));
  const offOk = await page.locator('#stage').count();
  await shot('09-offline');
  check(T + 'offline: página carrega', offOk > 0);
  if (offOk) {
    await page.click('nav [data-tab="shelf"]').catch(() => {});
    await page.waitForTimeout(600);
    const broken = await page.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).length);
    check(T + 'offline: sem imagens quebradas na estante', broken === 0, 'quebradas=' + broken);
  }
  await ctx.setOffline(false);

  // XSS básico
  await page.click('nav [data-tab="tasks"]').catch(() => {});
  await text.fill('<img src=x onerror="window.__xss=1">').catch(() => {});
  await tab.locator('form button[type=submit], form button:has-text("Adicionar"), form button:has-text("Criar")').first().click().catch(() => {});
  await page.waitForTimeout(400);
  check(T + 'texto do usuário escapado', !(await page.evaluate(() => window.__xss)));

  const real = errs.filter(e => !/offline reload|Failed to load resource.*net::ERR_INTERNET/.test(e));
  check(T + 'zero console.error/pageerror', real.length === 0, real.slice(0, 3).join(' | '));
  await ctx.close();
}

(async () => {
  if (!fs.existsSync(path.join(ROOT, 'index.html'))) { console.error('index.html não existe'); process.exit(2); }
  const port = await freePort();
  const srv = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const browser = await chromium.launch();
  try {
    await run(browser, `http://127.0.0.1:${port}`, { width: 360, height: 640 }, '360x640');
    await run(browser, `http://127.0.0.1:${port}`, { width: 412, height: 915 }, '412x915');
  } catch (e) { check('execução sem exceção', false, e.message.split('\n')[0]); }
  finally { await browser.close(); srv.kill(); }
  const f = results.filter(r => !r.ok).length;
  console.log(`\n${results.length - f}/${results.length} ok`);
  process.exit(f ? 1 : 0);
})();

// Simulador de balanceamento: node tools/simular.js [corridas=100] [dias=365]
// Usa store.js/logic.js reais (sem mocks de regra) com jogadores sintéticos.
'use strict';
const fs = require('fs'), path = require('path');
const L = require('../logic.js'), Store = require('../store.js');
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '../assets/manifest.json'), 'utf8'));
const DAY = 86400000, T0 = new Date(2026, 0, 1, 8, 0, 0).getTime();
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mem = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) }; };

// perfis: tarefas/dia, mistura de dificuldade [easy,medium,hard,epic], prazos, atraso ao concluir (fração do prazo), dias que joga (prob.)
const PROFILES = {
  casual:        { n: 2,  mix: [.5, .35, .12, .03], days: [1, 3], late: [0, .6],  play: .6 },
  regular:       { n: 4,  mix: [.35, .4, .2, .05],  days: [1, 5], late: [0, .8],  play: .85 },
  dedicado:      { n: 7,  mix: [.25, .4, .25, .1],  days: [1, 7], late: [0, .5],  play: .95 },
  procrastinador:{ n: 4,  mix: [.35, .4, .2, .05],  days: [2, 7], late: [.9, 1.6], play: .8 },
  farmer:        { n: 60, mix: [1, 0, 0, 0],        days: [1, 1], late: [0, 0],   play: 1, farm: true }, // tarefas triviais criadas e concluídas após 61 s
};
function pick(rng, w) { let r = rng(), i = 0; for (; i < w.length - 1; i++) { if (r < w[i]) break; r -= w[i]; } return L.ORDER[i]; }
const med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * p))] : null; };

function run(name, P, seed, DAYS) {
  const rng = mulberry(seed), clock = { t: T0 }, storage = mem();
  Store.init(manifest, { rng, now: () => clock.t, storage });
  Store.chooseLine(4);
  const out = { hatch: null, ev1: null, ev2: null, firstEpic: null, firstLeg: null, lv: {}, own: {}, leg: {}, capDays: 0, played: 0, zero: 0, done: 0, factor: [], xpDay: [], bonus: {} };
  const pending = [];
  let prevXp = 0;
  for (let d = 0; d < DAYS; d++) {
    clock.t = T0 + d * DAY + 8 * 3600000;
    const play = rng() < P.play;
    if (play) {
      out.played++;
      for (let i = 0; i < P.n; i++) {
        const diff = pick(rng, P.mix), days = P.days[0] + Math.floor(rng() * (P.days[1] - P.days[0] + 1));
        const t = Store.addTask('tarefa ' + d + '-' + i, days, diff);
        const due = P.farm ? clock.t + 61000 : clock.t + days * DAY * (P.late[0] + rng() * (P.late[1] - P.late[0])) + 61000;
        pending.push({ id: t.id, due: Math.max(due, clock.t + 61000) });
      }
    }
    // conclui tudo que venceu até o fim do dia (22h)
    const endDay = T0 + d * DAY + 22 * 3600000;
    pending.sort((a, b) => a.due - b.due);
    let dayXp = 0, capped = false;
    while (pending.length && pending[0].due <= endDay) {
      const p = pending.shift(); clock.t = Math.max(clock.t, p.due);
      const r = Store.completeTask(p.id);
      out.done++; if (r.award.xp === 0) out.zero++; else if (r.award.factor != null) out.factor.push(r.award.factor);
      if (r.award.capped) capped = true;
      dayXp += r.award.xp;
      if (r.hatched && out.hatch === null) out.hatch = d;
      if (r.evolved) { if (out.ev1 === null) out.ev1 = d; else if (out.ev2 === null) out.ev2 = d; }
      if (r.drop) { if (r.drop.rarity === 'epic' && out.firstEpic === null) out.firstEpic = d; if (r.drop.rarity === 'legendary' && out.firstLeg === null) out.firstLeg = d; }
    }
    if (capped) out.capDays++;
    if (play) out.xpDay.push(dayXp);
    for (const k of [7, 30, 90, 180, 365]) if (d === k - 1) {
      const s = Store.get(), st = Store.stats();
      out.lv[k] = s.level; out.own[k] = st.owned; out.leg[k] = st.byRarity.legendary.have; out.bonus[k] = Store.bonus();
    }
  }
  return out;
}

const RUNS = +process.argv[2] || 100, DAYS = +process.argv[3] || 365;
const f = (v, d = 0) => v == null ? '  —' : (Math.round(v * 10 ** d) / 10 ** d).toString();
console.log(`Simulação: ${RUNS} corridas × ${DAYS} dias por perfil (mediana; entre parênteses p10–p90)\n`);
const report = {};
for (const [name, P] of Object.entries(PROFILES)) {
  const nr = P.farm ? Math.min(RUNS, 3) : RUNS, nd = P.farm ? Math.min(DAYS, 90) : DAYS; // farmer é caro: poucas corridas/dias
  const R = []; for (let s = 1; s <= nr; s++) R.push(run(name, P, s * 7919, nd));
  const g = fn => R.map(fn).filter(v => v != null);
  const row = {
    xpDia: med(g(r => med(r.xpDay))), capPct: 100 * med(g(r => r.capDays / Math.max(1, r.played))), zeroPct: 100 * med(g(r => r.zero / Math.max(1, r.done))),
    fator: med(g(r => med(r.factor))), hatch: med(g(r => r.hatch)), ev1: med(g(r => r.ev1)), ev2: med(g(r => r.ev2)),
    ep: med(g(r => r.firstEpic)), lg: med(g(r => r.firstLeg)),
  };
  report[name] = row;
  console.log(`== ${name} (${P.n} tarefas/dia, joga ${P.play * 100}% dos dias)`);
  console.log(`  XP/dia jogado: ${f(row.xpDia)} | dias no teto: ${f(row.capPct)}% | concluídas sem XP: ${f(row.zeroPct, 1)}% | fator mediano de decaimento: ${f(row.fator, 2)}`);
  console.log(`  choca: dia ${f(row.hatch)} | evolui 1: dia ${f(row.ev1)} (p10–p90 ${f(pct(g(r => r.ev1), .1))}–${f(pct(g(r => r.ev1), .9))}) | evolui 2: dia ${f(row.ev2)}`);
  console.log(`  1º épico: dia ${f(row.ep)} | 1º lendário: dia ${f(row.lg)}`);
  for (const k of [7, 30, 90, 180, 365]) if (k <= (P.farm ? Math.min(DAYS, 90) : DAYS)) console.log(`  dia ${String(k).padStart(3)}: nível ${f(med(g(r => r.lv[k])))} | itens únicos ${f(med(g(r => r.own[k])))}/${manifest.items.length} (${f(100 * med(g(r => r.own[k])) / manifest.items.length, 1)}%) | lendários ${f(med(g(r => r.leg[k])))} | bônus +${f(100 * med(g(r => r.bonus[k])), 1)}%`);
  console.log('');
}

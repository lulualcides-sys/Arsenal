/* Quest Notas — regras do jogo (funções puras, sem DOM; testáveis em Node). */
(function (root) {
  'use strict';
  const DAY = 86400000;

  // ---------- dificuldade automática (heurística local, offline) ----------
  const DIFF = {
    easy:   { label: 'Fácil',   xp: 20,  drop: 0.35, cls: 'd1' },
    medium: { label: 'Média',   xp: 40,  drop: 0.55, cls: 'd2' },
    hard:   { label: 'Difícil', xp: 80,  drop: 0.80, cls: 'd3' },
    epic:   { label: 'Épica',   xp: 150, drop: 1.00, cls: 'd4' },
  };
  const ORDER = ['easy', 'medium', 'hard', 'epic'];
  // Pesos por palavra-chave (texto já em minúsculas; acentos opcionais).
  const W_EPIC = /\b(projeto|monografia|tcc|mudan[cç]a|lan[cç]ar|migrar|declara[cç][aã]o|imposto|viagem|reform|disserta|casamento|(escrever|publicar) (um |o )?livro|criar (um |o |a )?(app|site|sistema|loja|empresa)|cnpj|passaporte|visto|do zero|concurso|emagrecer|aprender a|empresa|enem)/;
  const W_HARD = /\b(c[oó]digo|apresenta[cç][aã]o|relat[oó]rio|programar|desenvolver|implementar|planejar|prova|montar|pintar|faxina|bug|contrato|corrigir \d|entrevista|artigo|podcast|planilha de custos|cr[ií]tico|negociar|auditoria|curso|trabalho de grupo|or[cç]amento)/;
  const W_MED = /\b(estudar|escrever|organizar|revisar|treino|academia|reuni[aã]o|aula|consulta|pesquisar|limpar|lavar o carro|fazer (o )?(almo[cç]o|janta|jantar|feira|compras|mercado)|exerc[ií]cios|dever|cap[ií]tulo|resolver|passar a roupa|consertar|exame|financas|finan[cç]as)/;
  const W_EASY = /\b(ligar|comprar|pagar|pagr|enviar|responder|guardar|anotar|beber|tomar|ver|checar|mandar|buscar|marcar|agendar|lixo|pix|caf[eé]|assinar|trocar a l[aâ]mpada|pegar|confirmar|alongar|regar|abrir|carregar|alimentar|levar o cachorro|colocar|vacina|boleto|lou[cç]a|mercado|padaria|banho|escovar|varrer|dobrar|cama|sair com)(?![a-zà-ú])/;
  const W_BIG = /\b(toda|todo|todos|inteir[oa]|completa?|semana|m[eê]s|ano)\b/;
  const W_QUICK = /\b(rapidinho|r[aá]pido|rapid[ao]|curto|simples|s[oó] )/;

  /** Estima a dificuldade pelo texto. Limita o texto a 300 chars (anti-abuso). */
  function estimateDifficulty(text, days) {
    const t = String(text || '').toLowerCase().slice(0, 300).trim();
    if (!t) return 'easy';
    let score = 1; // 0=fácil .. 3=épica
    const words = t.split(/\s+/).length;
    if (words >= 8) score += 0.5;
    if (words >= 12) score += 0.5;
    if (W_EPIC.test(t)) score += 2;
    else if (W_HARD.test(t)) score += 1;
    else if (W_MED.test(t)) score += 0;
    else if (W_EASY.test(t) && words <= 7) score -= 1;
    const h = t.match(/(\d+)\s*(h|horas?)\b/);
    if (h) score += +h[1] >= 3 ? 1 : (+h[1] >= 2 ? 0.5 : 0);
    const q = t.match(/(\d+)\s*(p[aá]ginas?|quest[oõ]es|exerc[ií]cios|provas|itens|v[ií]deos|aulas|cap[ií]tulos)/);
    if (q) score += +q[1] >= 30 ? 1 : (+q[1] >= 10 ? 0.25 : 0);
    const m = t.match(/(\d+)\s*(min|minutos)\b/);
    if (m && !h) score -= +m[1] <= 15 ? 1.5 : 0.5;
    if (W_BIG.test(t) && !/\b(todos os dias|todo dia|toda semana)\b/.test(t)) score += 0.5;
    if (W_QUICK.test(t)) score -= 1;
    if (/\b(todos os dias|todo dia|toda semana|semanal|di[aá]rio)\b/.test(t)) score -= 0.5;
    if (days >= 14) score += 1; else if (days >= 7) score += 0.5; // prazo longo = tarefa maior
    return ORDER[Math.max(0, Math.min(3, Math.round(score)))];
  }

  // ---------- aprendizado com as correções do próprio usuário ----------
  const STOP = new Set('para pra com por uma uns umas dos das nos nas que mais meu minha meus minhas isso essa esse este esta aos como ser ter fazer'.split(' '));
  function tokens(text) {
    const t = String(text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').slice(0, 300);
    const out = new Set();
    for (const w of t.split(/[^a-z0-9]+/)) if (w.length >= 3 && !STOP.has(w)) out.add(w.slice(0, 5));
    return out;
  }
  function jaccard(a, b) {
    if (!a.size || !b.size) return { sim: 0, shared: 0 };
    let n = 0; for (const x of a) if (b.has(x)) n++;
    return { sim: n / (a.size + b.size - n), shared: n };
  }
  /** Dificuldade sugerida: aprende com tarefas que o usuário corrigiu à mão (learned = [{text, diff}]). */
  function suggestDifficulty(text, days, learned) {
    const base = estimateDifficulty(text, days);
    const tk = tokens(text); if (!tk.size || !Array.isArray(learned) || !learned.length) return base;
    const near = [];
    for (const l of learned) {
      if (!l || !DIFF[l.diff]) continue;
      const j = jaccard(tk, tokens(l.text));
      if (j.sim >= 0.34 && j.shared >= 1) near.push({ d: l.diff, sim: j.sim, shared: j.shared });
    }
    if (!near.length) return base;
    near.sort((a, b) => b.sim - a.sim);
    if (near[0].sim >= 0.6 || (near[0].sim >= 0.5 && near[0].shared >= 2)) return near[0].d;
    const votes = {}; for (const n of near.slice(0, 5)) votes[n.d] = (votes[n.d] || 0) + n.sim;
    const best = Object.keys(votes).sort((a, b) => votes[b] - votes[a])[0];
    return near.length >= 2 && votes[best] >= 0.9 ? best : base;
  }

  // ---------- XP com decaimento ----------
  /** Fração do XP: 100% no mesmo dia, cai linear até 40% no prazo, 20% depois. */
  function decayFactor(createdAt, deadlineDays, now) {
    const days = Math.max(1, Math.round(deadlineDays));
    const elapsed = (now - createdAt) / DAY;
    if (elapsed < 1) return 1;
    if (elapsed >= days) return elapsed > days + 1 ? 0.2 : 0.4;
    if (days <= 1) return 1;
    return 1 - 0.6 * ((elapsed - 1) / Math.max(1, days - 1));
  }

  const DAILY_CAP = 300, DAILY_SOFT_MAX = 400, OVERFLOW_RATE = 0.25, MAX_DROPS_DAY = 6, MIN_AGE_MS = 60000, COLLECTION_CAP = 0.25;

  /** XP de uma conclusão. Até DAILY_CAP/dia vale 100%; acima disso vale 25% (nunca zera o esforço), com teto de DAILY_SOFT_MAX. */
  function awardXp(task, now, bonus, daily) {
    if (now - task.createdAt < MIN_AGE_MS) return { xp: 0, reason: 'rapido' }; // criar+concluir no ato não vale
    const factor = decayFactor(task.createdAt, task.days, now);
    const full = Math.round(DIFF[task.diff].xp * factor * (1 + bonus));
    const used = daily && daily.date === dayKey(now) ? daily.xp : 0;
    const room = Math.max(0, DAILY_CAP - used);
    const overflow = full > room;
    let xp = overflow ? room + Math.round((full - room) * OVERFLOW_RATE) : full;
    xp = Math.max(0, Math.min(xp, DAILY_SOFT_MAX - used));
    return { xp, factor, capped: overflow, overflow, reason: xp === 0 ? 'teto' : null };
  }
  function dayKey(now) { const d = new Date(now); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

  // ---------- nível ----------
  /** XP necessário para ir do nível n ao n+1. */
  const xpToNext = n => Math.round(60 * Math.pow(n, 1.35));
  /** Aplica XP e devolve {level, xp, levelsGained}. */
  function addXp(level, xp, gain) {
    let l = level, x = xp + gain, up = 0;
    while (x >= xpToNext(l)) { x -= xpToNext(l); l++; up++; }
    return { level: l, xp: x, levelsGained: up };
  }
  /** Níveis em que a criatura evolui (≈4 semanas e ≈4 meses de uso regular). */
  const EVOLVE_AT = [8, 15];
  /** Estágio da criatura: -1 ovo; 0 filhote; 1; 2 (se a linha tiver 3 estágios). */
  function stageFor(level, stagesInLine, hatched) {
    if (!hatched) return -1;
    const s = level >= EVOLVE_AT[1] ? 2 : level >= EVOLVE_AT[0] ? 1 : 0;
    return Math.min(s, stagesInLine - 1);
  }
  const BACKGROUNDS = [{ id: 'Forest', lvl: 1, file: 'Forest_Background.png', name: 'Floresta' },
    { id: 'Cave', lvl: 5, file: 'Cave_Back.png', name: 'Caverna' },
    { id: 'Lab', lvl: 10, file: 'Lab_Background.png', name: 'Laboratório' }];

  // ---------- drops ----------
  const WEIGHTS = { easy: [74, 20, 5.5, 0.5], medium: [68, 23, 8, 1], hard: [58, 28, 12, 2], epic: [42, 33, 20, 5] };
  const RAR = ['common', 'rare', 'epic', 'legendary'];
  const PITY_RARE = 10, PITY_EPIC = 30; // sem raro+ em 10 drops → raro garantido; sem épico+ em 30 → épico

  // ---------- captura ----------
  const ENC_BASE = { easy: 0.16, medium: 0.22, hard: 0.30, epic: 0.38 }, MAX_ENCOUNTERS_DAY = 3;
  const BALLS = [['master-ball.png', 1], ['ultra-ball.png', 0.7], ['great-ball.png', 0.55], ['poke-ball.png', 0.4]];
  const NO_BALL_CHANCE = 0.25, CATCH_PITY = 3; // sem bola: 25%; após 2 fugas seguidas a 3ª captura é garantida
  function rollEncounter(diff, rng, mul) { return rng() < (ENC_BASE[diff] || ENC_BASE.easy) * (mul == null ? 1 : mul); }
  function bestBall(owned) { for (const b of BALLS) if (owned && owned[b[0]] > 0) return { file: b[0], chance: b[1] }; return null; }
  function catchChance(ball, misses) { if ((misses | 0) >= CATCH_PITY - 1) return 1; return ball ? ball.chance : NO_BALL_CHANCE; }
  /** Sorteia uma linha ainda não capturada (linhas de 2 estágios saem 2× mais que as de 3). null se capturou tudo. */
  function pickWildLine(lines, caught, rng) {
    const pool = []; let tot = 0;
    lines.forEach((l, i) => { if (caught.has(i)) return; const w = l.stages.length >= 3 ? 1 : 2; pool.push([i, w]); tot += w; });
    if (!pool.length) return null;
    let r = rng() * tot; for (const p of pool) { r -= p[1]; if (r < 0) return p[0]; }
    return pool[pool.length - 1][0];
  }

  /** Decide o drop. pity = {rare, epic} (contadores). rng() ∈ [0,1). Retorna {rarity|null, pity}. */
  function rollDrop(diff, pity, rng, mul) {
    const p = { rare: pity.rare || 0, epic: pity.epic || 0 };
    if (rng() >= DIFF[diff].drop * (mul == null ? 1 : mul) && p.rare < PITY_RARE - 1) { return { rarity: null, pity: p }; }
    const w = WEIGHTS[diff]; let r = rng() * 100, idx = 0;
    for (; idx < 3; idx++) { if (r < w[idx]) break; r -= w[idx]; }
    if (p.epic + 1 >= PITY_EPIC && idx < 2) idx = 2;
    else if (p.rare + 1 >= PITY_RARE && idx < 1) idx = 1;
    p.rare = idx >= 1 ? 0 : p.rare + 1;
    p.epic = idx >= 2 ? 0 : p.epic + 1;
    return { rarity: RAR[idx], pity: p };
  }
  /** Escolhe um item da raridade; prioriza os que o jogador ainda não tem (70%). */
  function pickItem(items, rarity, owned, rng) {
    const pool = items.filter(i => i.rarity === rarity); if (!pool.length) return null;
    const fresh = pool.filter(i => !owned[i.file]);
    const src = fresh.length && rng() < 0.7 ? fresh : pool;
    return src[Math.floor(rng() * src.length)];
  }
  /** Bônus passivo de XP da coleção: proporcional ao valor (raridade) dos itens únicos, chegando ao teto só com a coleção completa (curva côncava). */
  const RARITY_VALUE = { common: 1, rare: 3, epic: 8, legendary: 20 };
  function collectionBonus(items, owned) {
    let have = 0, total = 0;
    for (const i of items) { const v = RARITY_VALUE[i.rarity] || 0; total += v; if (owned[i.file]) have += v; }
    return total ? COLLECTION_CAP * Math.pow(have / total, 0.6) : 0; // curva côncava: os primeiros itens já se notam
  }

  const api = { DIFF, ORDER, estimateDifficulty, suggestDifficulty, tokens, EVOLVE_AT, decayFactor, awardXp, dayKey, xpToNext, addXp, stageFor, BACKGROUNDS,
    rollDrop, pickItem, collectionBonus, rollEncounter, bestBall, catchChance, pickWildLine, MAX_ENCOUNTERS_DAY, ENC_BASE, BALLS, NO_BALL_CHANCE, CATCH_PITY, DAILY_CAP, DAILY_SOFT_MAX, MAX_DROPS_DAY, COLLECTION_CAP, PITY_RARE, PITY_EPIC, DAY, RAR };
  root.QuestLogic = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

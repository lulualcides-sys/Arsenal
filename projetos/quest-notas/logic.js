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
  const W_EPIC = /\b(projeto|monografia|tcc|mudan[cç]a|lan[cç]ar|migrar|declara[cç][aã]o|imposto|viagem|reform|disserta|casamento|livro|cnpj|passaporte|visto|do zero|concurso|emagrecer|aprender a|empresa|enem|app\b)/;
  const W_HARD = /\b(relat[oó]rio|programar|desenvolver|implementar|planejar|prova|montar|pintar|faxina|bug|contrato|corrigir \d|entrevista|artigo|podcast|planilha de custos|cr[ií]tico|negociar|auditoria|curso|trabalho de grupo|or[cç]amento)/;
  const W_MED = /\b(estudar|escrever|organizar|revisar|treino|academia|reuni[aã]o|aula|consulta|pesquisar|limpar|lavar o carro|fazer (o )?(almo[cç]o|janta|jantar|feira|compras|mercado)|exerc[ií]cios|dever|cap[ií]tulo|resolver|passar a roupa|consertar|exame|financas|finan[cç]as)/;
  const W_EASY = /\b(ligar|comprar|pagar|pagr|enviar|responder|guardar|anotar|beber|tomar|ver|checar|mandar|buscar|marcar|agendar|lixo|pix|caf[eé]|assinar|trocar a l[aâ]mpada|pegar|confirmar|alongar|regar|abrir|carregar|alimentar|levar o cachorro|colocar|vacina|boleto)\b/;
  const W_BIG = /\b(toda|todo|todos|inteir[oa]|completa?|semana|m[eê]s|ano|40|30|20)\b/;
  const W_QUICK = /\b(rapidinho|r[aá]pido|rapid[ao]|curto|simples|s[oó] )/;

  /** Estima a dificuldade pelo texto. Limita o texto a 300 chars (anti-abuso). */
  function estimateDifficulty(text) {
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
    const m = t.match(/(\d+)\s*(min|minutos)\b/);
    if (m && !h) score -= +m[1] <= 15 ? 1.5 : 0.5;
    if (W_BIG.test(t) && !/\b(todos os dias|todo dia|toda semana)\b/.test(t)) score += 0.5;
    if (W_QUICK.test(t)) score -= 1;
    if (/\b(todos os dias|todo dia|toda semana|semanal|di[aá]rio)\b/.test(t)) score -= 0.5;
    return ORDER[Math.max(0, Math.min(3, Math.round(score)))];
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

  const DAILY_CAP = 300, MIN_AGE_MS = 60000, COLLECTION_CAP = 0.25;

  /** Calcula o XP de uma conclusão. state.daily = {date, xp}. */
  function awardXp(task, now, bonus, daily) {
    if (now - task.createdAt < MIN_AGE_MS) return { xp: 0, reason: 'rapido' }; // criar+concluir no ato não vale
    const factor = decayFactor(task.createdAt, task.days, now);
    let xp = Math.round(DIFF[task.diff].xp * factor * (1 + bonus));
    const used = daily && daily.date === dayKey(now) ? daily.xp : 0;
    const room = Math.max(0, DAILY_CAP - used);
    const capped = xp > room;
    xp = Math.min(xp, room);
    return { xp, factor, capped, reason: xp === 0 && capped ? 'teto' : null };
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
  /** Estágio da criatura: -1 ovo; 0 filhote; 1; 2 (se a linha tiver 3 estágios). */
  function stageFor(level, stagesInLine, hatched) {
    if (!hatched) return -1;
    const s = level >= 10 ? 2 : level >= 5 ? 1 : 0;
    return Math.min(s, stagesInLine - 1);
  }
  const BACKGROUNDS = [{ id: 'Forest', lvl: 1, file: 'Forest_Background.png', name: 'Floresta' },
    { id: 'Cave', lvl: 5, file: 'Cave_Back.png', name: 'Caverna' },
    { id: 'Lab', lvl: 10, file: 'Lab_Background.png', name: 'Laboratório' }];

  // ---------- drops ----------
  const WEIGHTS = { easy: [74, 20, 5.5, 0.5], medium: [68, 23, 8, 1], hard: [58, 28, 12, 2], epic: [42, 33, 20, 5] };
  const RAR = ['common', 'rare', 'epic', 'legendary'];
  const PITY_RARE = 10, PITY_EPIC = 30; // sem raro+ em 10 drops → raro garantido; sem épico+ em 30 → épico

  /** Decide o drop. pity = {rare, epic} (contadores). rng() ∈ [0,1). Retorna {rarity|null, pity}. */
  function rollDrop(diff, pity, rng) {
    const p = { rare: pity.rare || 0, epic: pity.epic || 0 };
    if (rng() >= DIFF[diff].drop && p.rare < PITY_RARE - 1) { return { rarity: null, pity: p }; }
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
  /** Bônus passivo de XP da coleção (itens únicos), com teto. */
  function collectionBonus(items, owned) {
    const val = { common: 0.0005, rare: 0.003, epic: 0.01, legendary: 0.03 };
    let b = 0; for (const i of items) if (owned[i.file]) b += val[i.rarity];
    return Math.min(COLLECTION_CAP, b);
  }

  const api = { DIFF, ORDER, estimateDifficulty, decayFactor, awardXp, dayKey, xpToNext, addXp, stageFor, BACKGROUNDS,
    rollDrop, pickItem, collectionBonus, DAILY_CAP, COLLECTION_CAP, PITY_RARE, PITY_EPIC, DAY, RAR };
  root.QuestLogic = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

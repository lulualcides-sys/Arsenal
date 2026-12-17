# Checklist QA — Quest Notas (manual, complementa tests/e2e.js)
Rodar: `NODE_PATH=$(npm root -g) node tests/e2e.js` (capturas em tests/shots/, não commitar).

## Fluxo
- [ ] 1º acesso mostra seletor de 7 linhas; escolher grava `line`
- [ ] Ovo visível; criar tarefa; chip de dificuldade muda ao digitar e ao toque
- [ ] Prazo +/− limitado a 1–30; texto vazio/>300 rejeitado com mensagem
- [ ] Concluir: XP, chocar (1º XP), evolução, level up, drop animados em ordem; botões desabilitados durante animação
- [ ] Conclusão muito rápida/teto diário: toast explicativo e "Sem XP"
- [ ] Excluir pede confirmação; Concluídas (20) recolhível; estado vazio amigável
- [ ] Estante: filtros categoria/raridade, faltantes em silhueta, "carregar mais", detalhe ao toque, bônus %
- [ ] Pet: renomear (1–20), fundos bloqueados mostram nível, mudo persiste
- [ ] Exportar baixa .json; importar válido aplica; inválido/`__proto__` não corrompe; apagar tudo com confirmação dupla
- [ ] Recarregar mantém tudo; localStorage corrompido ⇒ estado novo + cópia `quest-notas-v1-corrompido`

## Offline/PWA
- [ ] SW ativo após 1ª visita; offline recarrega shell, sprites e estante sem imagens quebradas
- [ ] Instalável (manifest, ícones 192/512 maskable); atualização de versão limpa caches antigos

## Visual/Acessibilidade
- [ ] 360×640 e 412×915 sem scroll horizontal; nav inferior não cobre conteúdo; safe-area
- [ ] Alvos ≥44px; foco visível; aria-label nos botões de ícone; toast aria-live
- [ ] Pixel art nítida (image-rendering: pixelated); tema roxo/contraste legível
- [ ] prefers-reduced-motion reduz partículas
- [ ] Zero console.error/pageerror; zero requisições externas

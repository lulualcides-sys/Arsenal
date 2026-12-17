# Quest Notas — biblioteca de sprites (em preparação)

Aplicativo de anotações para celular em que concluir tarefas dá XP e faz uma criatura evoluir. Tarefas têm prazo (quanto mais demora, menos XP) e a dificuldade é reconhecida automaticamente. Concluir tarefas também sorteia itens (drip).

**Status:** só a biblioteca de arte está pronta (`assets/`). O app ainda não foi construído; design e plano aguardam aprovação.

- `assets/manifest.json`: o que existe (7 linhas de evolução + ovo, ~100 colecionáveis, 1.476 itens, 3 fundos, interface em pixel).
- `assets/LICENSES.md`: fontes e licenças (todas CC0).

## App (index.html)
PWA offline sem build: abra `index.html` servido por HTTP (`python3 -m http.server`) e "Adicionar à tela inicial" no Android.
- Módulos: `logic.js` (regras), `store.js` (estado/localStorage), `game.js` + `anim.js` (animações), `sfx.js` (áudio sintetizado), `ui-*.js` (abas), `main.js`, `sw.js`.
- Contrato entre módulos: `CONTRATO.md`. Testes: `node --test tests/*.test.js`; E2E: `NODE_PATH=$(npm root -g) node tests/e2e.js`.
- Regras: XP cai com o prazo (100% no dia → 40% no prazo → 20% depois), teto 300 XP/dia, sem XP se concluída em <1 min, dificuldade automática por heurística (corrigível), drops com pity, bônus passivo da coleção (teto +25%).
- Ao mudar assets: `node tools/gerar-precache.js`; ao publicar: aumentar `VERSION` em `sw.js`.
- Balanceamento: `node tools/simular.js [corridas] [dias]` joga 5 perfis sintéticos (casual, regular, dedicado, procrastinador, farmer) com as regras reais. Hospedagem em arquivo único: `python3 tools/empacotar-unico.py saida.html`.
- **Tema Pokémon (uso pessoal, fora do Git):** `python3 tools/montar-pack-pokemon.py /caminho/pokeapi/sprites` cria `assets-pokemon/` (49 linhas evolutivas, ovo, 399 itens). Ative com `?tema=pokemon` (volta ao padrão com `?tema=padrao`). As imagens são © The Pokémon Company: o pacote está no `.gitignore` e não deve ser publicado em site aberto/repositório público. Para página privada de arquivo único: `python3 tools/empacotar-unico.py saida.html --pokemon`.

# ECC — Everything Claude Code: agentes, skills, hooks e regras para Claude Code (20/12/2026)

- **Origem:** [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) (o README e o `SECURITY.md` apontam para `affaan-m/ECC`; parece o mesmo projeto, renomeado). Licença **MIT** (conferida no `LICENSE` e no `package.json`).
- **Código vinculado:** [`fontes/ferramentas/everything-claude-code`](../fontes/ferramentas/everything-claude-code), submódulo no commit `8dd0208` (20/12/2026), versão **2.2.3**.
- **Status:** apenas adicionado ao Arsenal. **Nada foi instalado nem executado** (nem `install.ps1`, nem `npm`, nem o plugin).

## O que é

Uma coleção grande de configuração para agentes de código: um "sistema operacional de agentes", segundo o próprio projeto. Foi feita para o **Claude Code**, mas o README diz que também serve a Codex, Cursor e OpenCode. Contagem feita nas pastas do submódulo:

| Peça | Quantidade | O que é |
|---|---:|---|
| `agents/` | 72 | subagentes especializados (revisão, planejamento, etc.) |
| `skills/` | 329 | instruções reutilizáveis por tarefa |
| `commands/` | 99 | comandos de barra |
| `rules/` | 23 | regras de código e de comportamento |
| `hooks/` | 30 entradas em 8 eventos | scripts que rodam sozinhos em eventos do Claude Code (`PreToolUse` 10, `Stop` 8, `SessionStart` 3, etc.) |
| Outros | — | `mcp-configs/`, `manifests/`, painel `ecc_dashboard.py`, guias (`the-longform-guide.md`, `the-security-guide.md`) |

Instalação, segundo o README: como *marketplace* de plugin do Claude Code (`/plugin marketplace add ...`) ou pelos instaladores `install.sh` e **`install.ps1` (Windows)**. Plugins do Claude Code não distribuem as regras sozinhos; elas exigem cópia manual.

## Por que é relevante para nós

- Já usamos Claude Code, e o ECC reúne num só lugar agentes, skills e hooks prontos que poderíamos **aproveitar peça por peça**.
- É referência de como organizar hooks, memória entre sessões e revisão automática.
- **Sobreposição:** o Arsenal e o seu ambiente já têm skills de processo (superpowers, mattpocock) e a pasta `prompts/`. Antes de adotar, comparar para não duplicar nem conflitar.

## Cautelas

1. **Não instalar tudo.** 329 skills, 99 comandos e 72 agentes aumentam o contexto e o gasto de tokens, e os **30 hooks rodam código seu a cada ação** do Claude Code (antes e depois de cada ferramenta, ao parar, etc.). Isso pode deixar as sessões mais lentas e mais caras. Se for testar, instalar **só o que for usar**.
2. **Fazer backup de `~/.claude`** antes de qualquer instalação (regra do Arsenal de preservar o que funciona). Hooks e regras podem alterar o comportamento do que já está aprovado.
3. **Hooks executam código.** Em 4 scripts que li (`cost-tracker.js`, `session-start.js`, `mcp-health-check.js` e um monitor de segurança em Python), as menções a URLs eram só comentários, **sem chamada de rede**. Mas são 30 entradas e **não revisei todas**. Um módulo opcional de monitoramento (`insaits-security-monitor.py`) é de terceiros e não aparece no `hooks.json`. Ler os scripts antes de ativar.
4. **Popularidade não verificada.** Fontes divergem (de ~82 mil a ~168 mil estrelas, em datas diferentes). Muitos espelhos e forks usam o mesmo nome; **usar só o repositório do autor**.
5. **Parte comercial ao redor.** O projeto tem site (`ecc.tools`), um GitHub App ("ECC Tools"), patrocinadores e pacotes npm (`ecc-universal`, `ecc-agentshield`). Nada disso foi examinado; não instalar o GitHub App nem pacotes npm sem ler.
6. **Projeto muito ativo e grande** (85 MB no clone raso; versão 2.x com commits diários). Fixar a versão ao testar.

## Piloto proposto (nada feito ainda)

1. Ler `README.md`, `the-security-guide.md` e `hooks/hooks.json` no submódulo.
2. Fazer **backup de `~/.claude`**.
3. Num projeto de teste (não nos jogos aprovados), instalar **só 2 ou 3 skills ou agentes** que resolvam algo concreto, sem hooks no início.
4. Comparar antes e depois: custo de tokens por sessão, tempo de resposta e se algo do fluxo atual quebrou.
5. Só adotar hooks depois de ler cada script que será ativado.

Fontes consultadas (secundárias): [resumo e discussão da comunidade](https://medium.com/@tentenco/everything-claude-code-inside-the-82k-star-agent-harness-thats-dividing-the-developer-community-4fe54feccbc1).

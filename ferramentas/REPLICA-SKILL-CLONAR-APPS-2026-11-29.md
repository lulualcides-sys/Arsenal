# The Replica skill: 11 skills para recriar apps

**Adicionado em:** 29/11/2026
**Projeto original:** https://github.com/Jakeschincariol/replica-skill (Jake Schincariol)
**Licença:** MIT (conferida no `LICENSE`)
**Status no Arsenal:** código vinculado como **submódulo Git** em [`fontes/ferramentas/replica-skill`](../fontes/ferramentas/replica-skill), commit `77c9436fb3d18c3d58169efb8caf4fe906b0dc51` (03/10/2026). **Não instalado** em `~/.claude/skills`, em nenhum PC ou projeto. Nada foi executado: o código e os testes do repositório não rodaram.

## O que é

São 11 skills (`SKILL.md`) para Claude Code. Juntas, recriam as **funcionalidades e fluxos** de um app existente ("clean-room": sem copiar código, marca, textos ou conteúdo do original). Cada etapa grava o resultado numa pasta `replica/` do projeto, e a etapa seguinte lê o que a anterior escreveu.

`recon → architect → design → build → backend → test → diff → entrepreneur → brand → launch → deploy`

| Skill | Função |
|---|---|
| `replica-recon` | Mapeia telas, fluxos, componentes e modelo de dados a partir de páginas públicas, screenshots e da sua própria conta |
| `replica-architect` | Escolhe stack, schema e API |
| `replica-design` | Gera tokens de design (cores, tipografia, espaçamento) com assets próprios |
| `replica-build` / `replica-backend` | Monta as telas; depois auth, banco, pagamentos e integrações |
| `replica-test` | Plano de testes e specs Playwright; bugs classificados por severidade |
| `replica-diff` | Nota de paridade com o original e lista do que falta |
| `replica-entrepreneur` | Reclamações reais de usuários (com link) viram correções e posicionamento |
| `replica-brand` | Novo nome e marca; varredura para remover qualquer vestígio do original |
| `replica-launch` / `replica-deploy` | Landing page, preços, listagem nas lojas; preflight e publicação |

São 6 scripts Python só com a biblioteca padrão, sem acesso à rede segundo o README: `imgdiff.py`, `parity.py`, `reviews.py`, `contrast.py`, `sweep.py` e `listing.py`.

## Usos possíveis nos nossos projetos (avaliação, nada medido)

| Projeto | Uso | Prioridade |
|---|---|---|
| Central de Softwares | `recon` + `entrepreneur` para avaliar se vale construir um concorrente de um SaaS, antes de escrever código | P1 |
| Pokémon Torre 2 | `replica-diff/imgdiff.py` (comparação de layout por bordas) e `replica-test` como apoio a regressão visual da UI. `contrast.py` para checar acessibilidade de cores | P2 |
| WildVox | `replica-launch` para landing e copy de lojas | P3 |
| NEXUS | Pouco aproveitável; não tem relação com o motor de probabilidades | — |

Sobreposição com o que já está no Arsenal: Playwright / playwright-mcp (testes), Spec Kit (planejamento) e as skills de gamedev.

## Cautelas

1. **Risco jurídico de "clonar":** mesmo com o método clean-room, marca, trade dress, termos de uso e patentes continuam valendo. Não use para recriar jogos ou apps específicos com nome, personagens, arte ou aparência deles (isso inclui propriedade da Nintendo/Game Freak no Pokémon Torre). O próprio README recomenda verificar marcas e consultar advogado antes de vender.
2. **Termos dos sites:** `recon` deve usar só páginas públicas e a própria conta. Nunca fazer scraping atrás de login nem contra os termos do site.
3. **Instruções externas:** os `SKILL.md` são instruções para o agente. Revise antes de instalar, porque `build`, `backend` e `deploy` executam comandos e publicam.
4. **Custos:** a skill é grátis, mas Stripe, hospedagem, domínio e uso do Claude não são.
5. **Popularidade não comprova qualidade:** o repositório tem cerca de 11 mil estrelas e foi criado em 2026. Não há garantia de manutenção.

## Como instalar quando quiser (não executado)

Como plugin no Claude Code:

```
/plugin marketplace add Jakeschincariol/replica-skill
/plugin install replica-skill@replica-skill
```

Ou copiando só as skills necessárias para `.claude/skills/` de um projeto de teste:

```bash
git submodule update --init fontes/ferramentas/replica-skill
cp -r fontes/ferramentas/replica-skill/replica-diff /caminho/do/projeto/.claude/skills/
```

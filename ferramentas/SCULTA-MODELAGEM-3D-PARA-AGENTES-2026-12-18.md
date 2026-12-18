# Sculta — motor de modelagem 3D em Rust para agentes de IA (18/12/2026)

- **Origem:** [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta), licença **GPL-3.0-or-later** (conferida no `Cargo.toml` e no `LICENSE`).
- **Código vinculado:** [`fontes/ferramentas/sculta`](../fontes/ferramentas/sculta), submódulo no commit `bdf8553` (15/12/2026), versão `0.4.8-dev` (a última tag é `v0.4.7`).
- **Status:** apenas adicionado ao Arsenal. **Nada foi instalado nem executado** (nem `npx`, nem `cargo build`).

## O que é

Um motor de **modelagem 3D sem interface** (headless), escrito em Rust, pensado para um agente de IA criar peças 3D por texto, sem precisar do Blender. Em vez de scripts `bpy`, o agente escreve uma linguagem declarativa em "pipe" (`box | bevel | shell | cut`) com seletores semânticos (`top_rim`, `vertical`) e recebe de volta o modelo, um render e um desenho técnico.

| Peça | Detalhe (segundo o README do projeto) |
|---|---|
| Entradas e saídas | importa `.glb`, `.obj`, `.stl`; exporta `.glb`, renderizações em PNG (4 vistas) e desenho técnico em SVG |
| Interfaces | linha de comando, WASM (via `npx -y sculta-3d`), **servidor MCP** (`sculta-mcp`) e uma *skill* para agentes (`SKILL.md`) |
| Foco | peças "duras" tipo CAD (flanges, caixas, furos), com booleanas, chanfros e consultas geométricas; sem placa de vídeo |
| Tamanho | binário de ~1,7 MB e WASM de ~0,8 MB, contra ~953 MB do Blender completo |
| Irmãos do mesmo autor | Hullyeah (colisão), BoneDry (rig e animação) e Jolteon (iluminação), citados no README; **não foram adicionados** |

## Para que serve no nosso fluxo

- Dar a um agente (Claude Code, OpenCode, Jarvis) uma ferramenta **leve** de 3D, para gerar modelos simples (caixas, peças com furos) e exportar `.glb`.
- Referência de como expor uma ferramenta a agentes por **MCP + skill + gramática** ao mesmo tempo.
- **Prioridade baixa hoje:** os jogos do Arsenal são 2D (HTML, Phaser, sprites). Só vale a pena se houver um projeto com 3D. Para 3D mais orgânico (personagens), já temos o kit de Blender Skills e o Meshy catalogados.

## Cautelas

1. **GPL-3.0 é copyleft forte.** Usar o Sculta **como ferramenta externa** (rodar o binário e usar os `.glb` que ele gera) é tranquilo. **Embutir o código ou ligá-lo dentro de um jogo ou app nosso** pode obrigar a abrir o código desse programa. Revisar antes de qualquer integração. Isto é uma leitura prática da licença, não aconselhamento jurídico.
2. **Os números de desempenho são do próprio projeto.** A tabela do README ("77× a 89× mais rápido", "3,49× menos tokens", "530× menor") compara com o Blender em testes do autor, **sem verificação independente**. A contagem de ~12,5 mil estrelas vem de um site de listagem de terceiros, e eu não confirmei.
3. **Projeto novo e em versão 0.x** (`0.4.8-dev`). A linguagem e a interface podem mudar.
4. **Escopo limitado:** modelagem poliédrica de peças tipo CAD. Não é um substituto de modelagem orgânica, escultura, texturas ou animação complexa.
5. **Instruções para agentes baixam texto da internet.** O README sugere pedir ao agente: `curl` de um documento de setup no GitHub, ler tudo e configurar. Isso faz o agente **obedecer a texto remoto**, um vetor de injeção de prompt. Prefira ler `docs/agent-setup.md` aqui no Arsenal antes de deixar um agente executá-lo.
6. **`npx -y sculta-3d`** baixa e executa um pacote npm. Não foi examinado.

## Piloto proposto (nada feito ainda)

1. Ler `AGENTS.md`, `SKILL.md` e `docs/agent-setup.md` do submódulo.
2. Construir o binário nativo em pasta separada (`cargo build --release`) e rodar o exemplo da flange do README; conferir que gera `.glb`, PNG e SVG.
3. Abrir o `.glb` num visualizador para verificar a qualidade do resultado.
4. Só então ligar o servidor MCP a um agente e pedir 3 peças simples, medindo acertos e tempo.
5. Decidir se há um uso real de 3D nos projetos antes de gastar mais tempo.

Fontes consultadas (secundárias, sem verificação independente de números): [listagem Sculta](https://aiindigo.com/tool/sculta), [comparação arbr vs sculta](https://aiindigo.com/compare/arbr-vs-sculta).

# ARSENAL — Biblioteca de código, ferramentas e pesquisas

## DeepSeek Harness — runtime de agentes de código em plugins (25/12/2026)

**[Ficha, cautelas e piloto proposto](ferramentas/DEEPSEEK-HARNESS-RUNTIME-AGENTE-2026-12-25.md)** — [origem oficial deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) (MIT, 0.4.0-alpha.1): runtime em que modelo, ferramentas, sessões, sandbox e laço do agente são plugins, com UI web, CLI, desktop e SDK. **Código vinculado como submódulo** em [fontes/ferramentas/deepseek-harness](fontes/ferramentas/deepseek-harness) (commit `e018ed8`). **Apenas adicionado, nada instalado.** Cautelas: o próprio projeto diz que **não foi auditado** e executa código gerado pelo modelo (usar só em VM ou contêiner); há **telemetria OTel e ID anônimo** cujo padrão e opt-out não confirmei; API paga; alpha instável.

## ECC — Everything Claude Code: agentes, skills, hooks e regras (20/12/2026)

**[Ficha, cautelas e piloto proposto](ferramentas/ECC-EVERYTHING-CLAUDE-CODE-2026-12-20.md)** — [origem oficial affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) (MIT, v2.2.3): 72 agentes, 329 skills, 99 comandos, 23 regras e 30 hooks para Claude Code (também Codex, Cursor e OpenCode), com instalador `install.ps1` para Windows. **Código vinculado como submódulo** em [fontes/ferramentas/everything-claude-code](fontes/ferramentas/everything-claude-code) (commit `8dd0208`). **Apenas adicionado, nada instalado.** Cautelas: **não instalar tudo** (contexto e tokens; os hooks rodam código a cada ação); fazer backup de `~/.claude`; só li uma amostra dos hooks; popularidade não verificada; usar só o repositório do autor.

## Sculta — modelagem 3D em Rust para agentes de IA (18/12/2026)

**[Ficha, cautelas e piloto proposto](ferramentas/SCULTA-MODELAGEM-3D-PARA-AGENTES-2026-12-18.md)** — [origem oficial wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) (**GPL-3.0-or-later**), motor de modelagem 3D headless (CLI, WASM e servidor MCP) que exporta `.glb`, PNG e SVG. **Código vinculado como submódulo** em [fontes/ferramentas/sculta](fontes/ferramentas/sculta) (commit `bdf8553`, v0.4.8-dev). **Apenas adicionado, nada instalado nem executado.** Cautelas: GPL é copyleft (não embutir em jogo/app nosso sem revisar); números de desempenho vs. Blender são do próprio projeto; escopo é peças tipo CAD; prioridade baixa enquanto os jogos forem 2D.

## Open Ultron — assistente de voz e "Pilot" que controla o PC, para Windows (18/12/2026)

**[Ficha, cautelas e piloto proposto](ferramentas/OPENULTRON-ASSISTENTE-VOZ-PILOT-WINDOWS-2026-12-18.md)** — [origem oficial codeWithNitish01/OpenUltron](https://github.com/codeWithNitish01/OpenUltron) (Apache-2.0), fork do OpenJarvis feito para **Windows 10/11**: palavra de ativação "Ultron", respostas faladas, ver a tela e **modo Pilot** que clica e digita por voz. **Código vinculado como submódulo** em [fontes/ferramentas/openultron](fontes/ferramentas/openultron) (commit `997ff41`). **Apenas adicionado, nada instalado nem executado.** Cautelas: projeto de dias de vida e de um autor; a avaliação de segurança é do próprio autor; por padrão o texto dos pedidos vai a modelos gratuitos de nuvem; herdou `ultron mine`/`ultron pearl` (mineração) do OpenJarvis, **não executar**.

## Freefall — agente de voz e tela que clica por você (18/12/2026)

**[Ficha, cautelas e piloto proposto](ferramentas/FREEFALL-AGENTE-VOZ-TELA-2026-12-18.md)** — [origem oficial walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) (MIT), a alternativa open source ao Skydive da OpenAI. **Código vinculado como submódulo** em [fontes/ferramentas/freefall](fontes/ferramentas/freefall) (commit `67d3757`, v0.3.0). Você fala, ele vê a tela e clica/digita; funciona com Ollama ou modelos de nuvem. **macOS é o suporte principal; Windows e Linux estão em prévia.** **Apenas adicionado, nada instalado nem executado.** Cautelas: com modelo de nuvem a tela inteira vai ao provedor; controle de mouse/teclado exige cuidado (injeção de prompt); projeto com dias de vida, números de popularidade não verificados.

## Jarvis no PC — OpenJarvis + controle do Windows, visão de tela e voz (17/12/2026)

**[Kit `toolkits/jarvis`: instalador, servidor MCP e roteiro de teste](toolkits/jarvis/LEIA-ME.md)** — mantém o OpenJarvis 1.0.4 intacto (Ollama local) e acrescenta clima de Mongaguá, trocar aba/janela, abrir apps, volume/mídia, **ver a tela sob pedido** (`gemma3:4b`) e voz por tecla ("Jeff, ..."). **Testes automatizados passam em Linux; nada foi instalado nem testado no PC do usuário** — o roteiro de 5 minutos no `LEIA-ME.md` é quem comprova. Design e plano em `docs/superpowers/`.


## NETRUNNER//HUD — painel do PC num tablet velho (09/12/2026)

**[Ficha](ferramentas/NETRUNNER-HUD-PAINEL-TABLET-2026-12-09.md)** — painel cyberpunk (CPU, temperaturas, Docker, GitHub, uso do Claude Code) servido por Python puro e exibido num tablet Android via túnel SSH. MIT. Submódulo em `fontes/ferramentas/netrunner-hud`. **Apenas adicionado, nada instalado.** Só funciona em Linux.

## Serial ClipPRO — cortes de VOD com IA local (03/12/2026)

**[Ficha técnica e plano de teste](ferramentas/SERIAL-CLIPPRO-IA-LOCAL-2026-12-03.md)** — [origem oficial denishark333/SerialClipPRO-Local-AI](https://github.com/denishark333/SerialClipPRO-Local-AI) (MIT). Aplicativo Windows para analisar VODs/arquivos locais e gerar cortes verticais com Whisper + Ollama, legendas e galeria de revisão. **Catalogado para testar em casa; não baixado nem instalado.** No PC com RTX 2060 e 16 GB RAM, começar pelo modelo mais leve; Gemma 4 12B requer cerca de 10 GB de VRAM segundo o README do projeto, acima da VRAM típica dessa placa. Teste inicial com vídeo curto e monitoramento de RAM/VRAM.



## Kit de animação e vídeo com IA — 18 ferramentas (08/12/2026)

**[Reanimate, Remotion Skills, Motion Design Skill, Motionmaxxing, Cinetic, MG Styles 15, Huashu Art Motion, Blender Skills, FFmpeg, Manim, Anidoodle, React Postprocessing, Three.quarks, Librosa, WhisperX, Openverse, EffectCraft e Tweakpane](ferramentas/KIT-ANIMACAO-VIDEO-IA-18-FERRAMENTAS-2026-12-08.md)** — **17 submódulos novos** em `fontes/ferramentas/` (o EffectCraft já existia). Fluxo: recriar → estilizar → animar → sonorizar → publicar. **Apenas adicionados, nada instalado.** Cautelas: `remotion-dev/skills` não tem licença identificada; Remotion tem licença paga para empresas; músicas do Openverse têm licenças CC individuais.

## Homedroid — celular Android antigo como servidor (01/12/2026)

**[Homedroid: servidor doméstico sem root — módulos, usos e cautelas](ferramentas/HOMEDROID-SERVIDOR-ANDROID-2026-12-01.md)** — [origem oficial sudiptacmd/homedroid](https://github.com/sudiptacmd/homedroid) (GPL-3.0). **Código vinculado como submódulo** em [fontes/ferramentas/homedroid](fontes/ferramentas/homedroid) (`v0.9.6.4-beta`). SSH, NAS, Jellyfin, Immich, Home Assistant, IA local e túneis. **Beta; apenas adicionado, nada instalado.**

## The Replica skill — 11 skills para recriar apps (29/11/2026)

**[The Replica skill: recon, build, testes, paridade e lançamento](ferramentas/REPLICA-SKILL-CLONAR-APPS-2026-11-29.md)** — [origem oficial Jakeschincariol/replica-skill](https://github.com/Jakeschincariol/replica-skill) (MIT). **Código vinculado como submódulo** em [fontes/ferramentas/replica-skill](fontes/ferramentas/replica-skill) (commit `77c9436`). Recria funcionalidades e fluxos de apps no estilo clean-room. **Não instalado nem executado.** Cautela: não usar para recriar jogos ou apps com nome, personagens ou arte de terceiros.

## OpenJarvis — agentes de IA locais (19/11/2026)

**[OpenJarvis: framework de agentes pessoais locais — teste, cautelas e piloto](ferramentas/OPENJARVIS-IA-LOCAL-AGENTES-2026-11-19.md)** — [origem oficial open-jarvis/OpenJarvis](https://github.com/open-jarvis/OpenJarvis) (Apache-2.0, Stanford). **Código vinculado como submódulo** em [fontes/ferramentas/openjarvis](fontes/ferramentas/openjarvis) (commit `c3ed63f`). Pacote 1.0.4 instalado e `jarvis doctor` executado em ambiente isolado; **conversa com modelo não testada e nada instalado no PC ou integrado aos projetos**. Cautela: inclui comandos de mineração de cripto (`jarvis mine`/`pearl`), que não devem ser usados.

## Estudo comparativo: Pokeborne Android → controles e desempenho do Pokémon Torre 2 (25/11/2026)

**[Auditoria técnica e plano de melhorias](ferramentas/POKEBORNE-TORRE2-ESTUDO-CONTROLES-DESEMPENHO-2026-11-25.md)** — análise do editor de layout touch, curva do analógico e ajuste de renderização do Pokeborne contra o joystick, controles, testes e pipeline Phaser/PixiJS do Torre 2. **Recomendações priorizadas:** editor de controles, calibração opcional do analógico, perfis de qualidade, carregamento tardio de efeitos e validação de gamepad físico. **Pesquisa apenas:** nenhum código do jogo foi alterado; o relatório distingue a campanha Phaser gerada no workflow do laboratório PixiJS mantido em `/lab.html`.

## Pokeborne Android — port para Android (25/11/2026)

**[Estudo técnico, recursos, requisitos e cautelas de licença](ferramentas/POKEBORNE-ANDROID-ANDROID-PORT-2026-11-25.md)** — [JayElDragon/Pokeborne-Android](https://github.com/JayElDragon/Pokeborne-Android), wrapper Android em WebView para o jogo web Pokeborne, com execução offline após preparar o espelho local, controles touch/gamepad e ajustes de 60/120 Hz. **Somente catalogado como referência:** o repositório contém o código do port, não os arquivos do jogo; não identificamos licença na raiz. Não copiamos código, ativos, APK ou espelho do jogo, não criamos submódulo e não alteramos Pokémon Torre 2.

## AutoClip e Postiz — Nexus Clips BR (16/11/2026)

**[Curadoria técnica: AutoClip (MIT) + Postiz (AGPL-3.0)](ferramentas/AUTOCLIP-POSTIZ-NEXUS-CLIPS-2026-11-16.md)** — edição local de clipes e agendamento/publicação social como opções para o projeto GTA-6-clips do Astra. **Catalogados, sem instalação ou integração**; piloto isolado, direitos, testes, comparação com o editor e a fila existentes e controle de custos são obrigatórios.

## Ferramenta principal recuperada: REA

**[REA — Reverse Engineer Anything](fontes/rea)** ([repositório original](https://github.com/morluto/rea)) é nosso principal kit de estudo de software e engenharia reversa. Seu código completo está ligado ao Arsenal como submódulo Git fixado em commit, ao lado do [Emerald Arena](fontes/emerald-arena).

**[Ver TODAS as ferramentas recuperadas: 204 repositórios](ferramentas/INVENTARIO-COMPLETO.md)** · **[Documentos originais dos prints/listas](ferramentas/arquivos-originais/)** · **[31 bibliotecas com código vinculado](ferramentas/RECUPERADOS-PRINTS-E-LISTAS.md)**

> O Arsenal guarda referências, documentos e repositórios vinculados. Não significa instalação no PC, licenciamento de ativos externos ou compilação de jogos.

**Atualização 10/10/2026:** [42 novas ferramentas pesquisadas](ferramentas/PESQUISA-GITHUB-2026-10-10.md), 13 novos submódulos Git. **Agora 204 repositórios no catálogo e 32 submódulos no total** (Emerald Arena + REA + 30 ferramentas).

Acervo central de desenvolvimento dos projetos **Pokémon Torre**, **NEXUS Score** e **WildVox**.

> ⚠️ O repositório é **público**: não incluir ROMs comerciais, conteúdo privado do NEXUS, senhas, tokens, relatórios pessoais, vídeos protegidos ou arquivos de usuários.

> **Jogo atualizado:** [Pokémon Torre Arena V11 Animada](jogos-html/Pokemon_Torre_Arena_V11_Animada.html) — spritesheets Idle/Walk/Attack/Hurt a 8 FPS e [guia dos PNGs](jogos-html/SPRITES_V11_GUIA.md). Não substitui a engine nativa GBA.

## HnS Legends — batalhas em tempo real no mapa (16/11/2026)

**[Estudo técnico e cautelas de licenciamento — HnS Legends M9](ferramentas/HNS-LEGENDS-BATALHAS-OVERWORLD-2026-11-16.md)** — [projeto original de HUY MAI](https://github.com/HuyMai0509/HnS-Legends). ROM hack Pokémon Heart & Soul com batalhas no overworld, HUD e movimentos animados; a versão M9 descreve 19 encontros com chefes e mecânica de esquivas. **Apenas referência catalogada**: repositório sem licença de reutilização identificada e sem código-fonte completo publicado na raiz. Não baixamos ROMs, patches nem recursos protegidos; nenhum jogo ou código foi alterado.

## MiroFish — simulador multiagente de cenários (08/11/2026)

**[MiroFish — catálogo, requisitos, aplicações e cautelas](ferramentas/MIROFISH-SIMULACAO-MULTIAGENTE-2026-11-08.md)** — [origem oficial 666ghj/MiroFish](https://github.com/666ghj/MiroFish) (AGPL-3.0). Simula interações de agentes de IA a partir de materiais iniciais; possível piloto para validação de hipóteses de produtos, WildVox e comunicação, **sem tratar saídas como previsões validadas ou sinais de trading**. **Somente catalogado**: não instalado, integrado ou testado; execução pode consumir APIs pagas de LLM e Zep.

## Kit de design para a campanha do Pokémon Torre 2 — 07/11/2026

**[Prompt /goal do redesign visual completo](prompts/GOAL-CAMPANHA-PIXELART-PREMIUM-2026-11-07.md)** · **[Instalação selecionada e testes do kit](toolkits/pokemon-campanha-design/README.md)**. Reutiliza Pixelorama, Tiled, LibreSprite, Spec Kit e Playwright já vinculados; vincula separadamente as skills de game design e SVG.js. SVG.js 3.2.8 é instalado apenas no ambiente isolado de CI/prototipagem, não no runtime do jogo. **Nenhuma alteração de batalha, Arena, saves, VFX ou publicação no Pokémon Torre 2.**

## Awesome GameDev Agent Skills — 07/11/2026

**[Coleção de 77 skills + roteador para agentes de desenvolvimento de jogos](ferramentas/AWESOME-GAMEDEV-AGENT-SKILLS-2026-11-07.md)** — [fonte oficial gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) (Apache-2.0). Curadoria para **Pokémon Torre 2** com prioridade em `create-game-assets`, `game-ui-ux`, `level-design` e testes de performance. Inclui cuidado com Phaser/PixiJS, histórico aprovado e instruções externas. **Referência apenas, sem instalação nem alteração no jogo.**

## 10 ferramentas de animação, VFX e composição — 06/11/2026

**[Friction, FreeMoCap, Effekseer, Theatre.js, OpenToonz, OpenVDB, Natron, Synfig Studio, SVG.js e Pencil2D](ferramentas/ANIMACAO-VFX-10-FERRAMENTAS-2026-11-06.md)** — dez repositórios oficiais conferidos, licenças, compatibilidade, riscos e testes sugeridos. Prioridades: **Effekseer** como laboratório isolado de VFX para Pokémon Torre 2; **SVG.js + Friction** para animações narrativas no WildVox. **Apenas catalogados:** nada instalado ou incorporado aos jogos, vídeos ou robôs.

## GitHub Trending — 10 projetos da captura de 04/11/2026

**[Catálogo verificado com os 10 projetos da imagem](ferramentas/GITHUB-TRENDING-10-PROJETOS-2026-11-04.md)** — agent-desktop, auto-ontology, Scrapling, DiscImageStudio, skills, claude-mem, floci, spec-kit, MoneyPrinterTurbo e worktrunk. Inclui fontes oficiais, licenças, usos por projeto, riscos e prioridades. **Sem instalação nem integração.** Spec Kit e mattpocock/skills já estavam catalogados; não foram duplicados.

**[Avaliação de integração e testes (06/11/2026)](ferramentas/INTEGRACOES-TESTES-GITHUB-TRENDING-2026-11-06.md)** — WildVox com piloto opcional MoneyPrinterTurbo aprovado em 81 testes; Pokémon Torre 2 com Worktrunk opcional e 481 testes unitários, aguardando verificações finais de navegador. Os demais projetos foram avaliados sem novas dependências. Testes não comprovam melhora de vídeo, FPS ou lucratividade.

## 5 skills de IA do ranking — 05/11/2026

**[grilling, HyperFrames, find-skills, agent-browser e design-taste-frontend](ferramentas/TOP-5-SKILLS-IA-2026-11-05.md)** — fontes oficiais, licenças, prioridades por projeto e cuidados de adoção. **Três referências novas:** grilling, agent-browser e design-taste-frontend. **Duas já catalogadas:** HyperFrames e find-skills, vinculadas aos registros existentes, sem duplicação. Prioridades: **agent-browser** para validação de interfaces do Pokémon Torre 2; **HyperFrames** para vídeo WildVox; **grilling** para planejamento crítico ATLAS/NEXUS. **Somente catalogado**, nenhuma instalação ou alteração operacional.

## The Agency — agentes especialistas para Codex, Cursor e Claude Code (05/11/2026)

**[The Agency / Agency Agents — análise técnica e roteiro de adoção seletiva](ferramentas/THE-AGENCY-AGENTS-2026-11-05.md)** — biblioteca open source [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents), licença MIT, com perfis de engenharia, testes, jogos, segurança e marketing. **Prioridade de piloto: Pokémon Torre 2**, com Code Reviewer, Minimal Change Engineer e Test Automation Engineer, em branch isolada e com testes de regressão. **Apenas catalogado:** os agentes não foram instalados, não existem alterações no jogo, no WildVox ou no ATLAS/NEXUS; uso das plataformas de IA ainda pode ter custos e limites próprios.

## Colibri — IA local sem GPU obrigatória (05/11/2026)

**[Colibri: motor de IA local, streaming de especialistas MoE e servidor compatível com APIs](ferramentas/COLIBRI-IA-LOCAL-2026-11-05.md)** — [projeto original JustVugg/colibri](https://github.com/JustVugg/colibri) (Apache 2.0 para o motor). **Apenas catalogado:** não foi instalado nem integrado ao Pokémon Torre 2, WildVox ou NEXUS. A inferência local pode poupar chamadas externas, mas modelos enormes podem ser extremamente lentos e consumir centenas de GB de SSD. Recomendação: iniciar um piloto com modelo menor, medindo velocidade, qualidade e custo real.

## 7 ferramentas de Pixel Art, UI e validação Phaser — 04/11/2026

**[Pixelorama, Phaser Editor v5, Tiled, Gridvana, PixelDust, Playwright e LibreSprite](ferramentas/PIXELART-UI-PHASER-7-FERRAMENTAS-2026-11-04.md)** — roteiro de integração para o **Pokémon Torre 2**: spritesheets dos 18 golpes, mapas em camadas, UI sem sobreposições e comparação de screenshots do Phaser real com aprovação visual obrigatória. **Sete referências catalogadas; não significa instalação ou mudança de gameplay/publicação.** Prioridade inicial: Pixelorama + Tiled + Playwright; editor comercial apenas se o piloto gratuito for insuficiente.

## 10 novas ferramentas de IA e automação — 01/11/2026

**[Catálogo verificado: HyperFrames, Camofox, Agentic Inbox, Claude Ads, Open-LLM-VTuber, Open Generative AI (antigo Higgsfield), LibreChat, Fincept Terminal, Vibe-Trading e AutoHedge](ferramentas/IA-OPEN-SOURCE-10-FERRAMENTAS-2026-11-01.md)** — 10 projetos com repositórios oficiais, usos possíveis em **WildVox, Realizações Imóveis, Central de Softwares e Nexus Quant**, prioridades, licenças e alertas sobre preços, antidetecção, proteção de dados e riscos de trading. **Apenas catalogados; nada instalado, executado ou conectado a dinheiro real.**

## Buscando 1 Milhão — CRM, vendas e leads (31/10/2026)

**[Avaliação comercial e integração para nossos projetos](ferramentas/BUSCANDO-1-MILHAO-2026-10-31.md)** — [Buscando 1 Milhão, de Matheus Gomes](https://github.com/soumatheusgomes/buscandomilhao): prompt para construir um sistema de prospecção e CRM com IA. **Melhor aproveitamento:** qualificação de leads, funis de clientes/afiliados, atendimento com afirmações verificadas, follow-up autorizado, métricas de conversão e controle de custo para **Central de Softwares e Realizações Imóveis**, com uso comercial isolado em NEXUS Score e WildVox. **Não existe software pronto nem faturamento de R$ 1 milhão comprovado pelo repositório.** Referência catalogada, sem instalação ou envios automatizados; licença de reutilização do texto/código não identificada. Evitar prospecção automatizada por DMs não solicitadas, priorizando comunicação consentida e integrações oficiais.

## Vibe Coding Toolkit — regras de qualidade e refatoração segura (31/10/2026)

**[Análise técnica e plano de adoção para Pokémon Torre 2](ferramentas/VIBE-CODING-TOOLKIT-POKEMON-TORRE-2-2026-10-31.md)** — [Vibe Coding Toolkit de Matheus Gomes](https://github.com/soumatheusgomes/vibe-coding-toolkit) (MIT): prompts 08 (ESLint quality gates), 09 (refatoração de arquivos extensos) e 02 (redução de warnings). Foi constatado que o Pokémon Torre 2 tem scripts de testes e verificações, mas não um `lint` declarado no `package.json`. **Catalogado como referência e plano; nenhum código de jogo alterado, dependência instalada ou refatoração executada.** Adotar em branch isolada e com regressão de Phaser/Chromium antes de mesclar.

## FindSkills — pesquisa de skills para Pokémon Torre 2 (30/10/2026)

**[FindSkills.org](https://www.findskills.org/)** e **[Find Skills (Vercel)](https://www.skills.sh/vercel-labs/skills/find-skills)** são serviços/projetos distintos para descobrir habilidades de agentes. **[Análise de compatibilidade com o Pokémon Torre 2](ferramentas/FINDSKILLS-POKEMON-TORRE-2-2026-10-30.md)**: Phaser na campanha, PixiJS 7.4.3 no laboratório antigo; prioridades: Playwright, diagnóstico de desempenho e boas práticas Phaser. **Quatro skills instaladas como instruções no Pokémon Torre 2** via [PR #383](https://github.com/lulualcides-sys/Pok-mon-torre-2/pull/383), com referências e licenças. Nenhum executável npm/CLI foi instalado no PC; código de jogo preservado.

## Economia de contexto — Graphiti + Obsidian (30/10/2026)

**[Guia prático: memória de projetos e redução de tokens](ferramentas/GRAPHITI-OBSIDIAN-ECONOMIA-TOKENS.md)** — combina a recuperação seletiva de contexto com documentação persistente:

- **[Graphiti](fontes/ferramentas/graphiti)** ([origem](https://github.com/getzep/graphiti)): **já vinculado** como submódulo Git ao Arsenal. Framework open source para grafos temporais, memória de agentes e busca híbrida; exige infraestrutura e pode consumir tokens na ingestão.
- **[Obsidian](https://obsidian.md/)** ([releases oficiais](https://github.com/obsidianmd/obsidian-releases)): notas em Markdown e índices de decisões, testes e pendências. **Catalogado como referência**; o aplicativo não é open source, seu código não foi adicionado e nada foi instalado.

> **Economia de tokens não é automática:** enviar ao modelo só notas/trechos relevantes, em vez de históricos completos. Começar com Markdown + busca no GitHub; avaliar Graphiti apenas se a complexidade justificar.

## Novos projetos dos vídeos — 29/10/2026

**[7 ferramentas open source verificadas e pesquisa RTX 2060](ferramentas/VIDEOS-OPEN-SOURCE-RTX2060-2026-10-29.md)** — GPU Unlock, Win11Debloat, CleanYourTV, SmartTube, UAD-ng, ReVanced Manager e Pi-hole; extras Turing Unlock (RTX 2060 experimental) e OptiScaler (jogos offline). Inclui fontes oficiais, licenças, riscos e resultados efetivamente documentados. **Apenas referências catalogadas: nenhuma instalação ou alteração no PC/projetos.**

## Kits de desenvolvimento com IA — Superpowers e Spec Kit

Os dois projetos **já estão vinculados ao Arsenal como submódulos Git** (versões fixadas, sem duplicar o código). Eles também constam do [inventário completo](ferramentas/INVENTARIO-COMPLETO.md):

- **[Superpowers — obra/superpowers](fontes/ferramentas/superpowers)** ([origem oficial](https://github.com/obra/superpowers)): conjunto de habilidades e metodologia para agentes de desenvolvimento, com planejamento, depuração sistemática, testes antes da implementação e revisão de código. Referência Git fixada em `bb92a777`.
- **[Spec Kit — github/spec-kit](fontes/ferramentas/spec-kit)** ([origem oficial](https://github.com/github/spec-kit)): kit de desenvolvimento orientado por especificações (SDD), planejamento, tarefas verificáveis e fluxos de correção. Referência Git fixada em `04437605`.

Para baixar **somente esses dois submódulos** em um clone existente do Arsenal:

```bash
git submodule update --init fontes/ferramentas/superpowers fontes/ferramentas/spec-kit
```

> **Estado real:** vinculados ao repositório; isso **não** significa que os plugins ou comandos foram instalados no computador, no ChatGPT ou nos projetos. Os submódulos permanecem fixados nos commits registrados no Arsenal; atualizar para versões novas exige revisão de compatibilidade.

## Nova ferramenta catalogada — 14/10/2026

- **[OmniRoute — gateway de IA com fallback, múltiplos provedores e APIs](ferramentas/OMNIROUTE.md)** ([projeto oficial](https://github.com/diegosouzapw/OmniRoute)): referência para NEXUS, WildVox e desenvolvimento do Pokémon Torre. **Catalogada; não instalada nos projetos nem no PC.**

## Nova auditoria de animações — 22/10/2026

**[Emerald Arena v0.13.0 → matriz para Pokémon Torre 2](docs/EMERALD-ARENA-AUDITORIA-TORRE-2-2026-10-22.md)**: estudo do site, 89 perfis de movimentos, captura, Pokébolas, troca, efeitos de terreno e prioridades de implementação com regras de licença. O repositório **já estava** em [`fontes/emerald-arena`](fontes/emerald-arena) e o submódulo aponta para o mesmo commit `e1502f9` da origem, portanto não criamos cópia duplicada. Documentação de estudo, sem alterar golpes aprovados no Torre 2.

## Seções

| Caminho | O que você encontra |
| --- | --- |
| [`fontes/emerald-arena/`](fontes/emerald-arena/) | **Repositório original do Emerald Arena**, anexado como *submódulo Git* no commit fixado: código C, IA, física, golpes, sprites e ferramentas; respeite licenças do upstream |
| [`pokemon-torre/`](pokemon-torre/) | Nossa adaptação experimental de progressão em torre (C e testes), e indicações de protótipos HTML |
| [`ferramentas/`](ferramentas/) | Inventário de projetos GitHub, ferramentas, APIs e referências técnicas |
| [`projetos/`](projetos/) | Links para NEXUS e WildVox — não duplicamos os dados privados |
| [`docs/`](docs/) | Créditos, licenças, inventário e status real |

### Baixar o código completo incluindo Emerald Arena

```bash
git clone --recurse-submodules https://github.com/lulualcides-sys/Arsenal.git
```

Se já clonou:

```bash
git submodule update --init --recursive
```

A pasta `fontes/emerald-arena` é **código-fonte original do projeto upstream**, não uma ROM de Pokémon Emerald. O motor original foi construído como modificação do projeto público `pret/pokeemerald`, exigindo um ambiente GBA para compilar. **Não inclui ROM comercial, jogo compilado nem promete suporte a todos os Pokémon.**

## Estado dos projetos

- **Emerald Arena:** código-fonte de terceiros preservado na versão original, sem alteração.
- **Pokémon Torre GBA:** nosso código de integração **experimental**, com testes locais de lógica; não compilado como ROM jogável.
- **Pokémon Torre HTML:** protótipos V1–V10 desenvolvidos separadamente; não são o motor nativo.
- **NEXUS:** projeto principal permanece em repositório **privado**.
- **WildVox:** automações no repositório próprio.

Leia [o inventário completo](ferramentas/INVENTARIO-COMPLETO.md) e [o catálogo anterior](ferramentas/INVENTARIO.md) e [o estado de cada item](docs/STATUS-E-LICENCAS.md).

**Aviso:** Pokémon e marcas associadas são propriedade dos respectivos titulares. Códigos e recursos de terceiros têm suas próprias licenças. Não distribuir ROMs comerciais.

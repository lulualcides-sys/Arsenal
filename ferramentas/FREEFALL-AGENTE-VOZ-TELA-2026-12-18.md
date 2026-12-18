# Freefall — agente de voz e tela que clica por você (18/12/2026)

- **Origem:** [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall), licença **MIT** (conferida no arquivo `LICENSE`).
- **Código vinculado:** [`fontes/ferramentas/freefall`](../fontes/ferramentas/freefall), submódulo no commit `67d3757` (18/12/2026), versão **0.3.0** (17/12/2026).
- **Status:** apenas adicionado ao Arsenal. **Nada foi baixado como instalador, instalado nem executado.**

## O que é

Agente de voz e tela: você fala (ou digita), ele **enxerga a tela** e **clica, digita e rola** nos seus programas, começando a agir enquanto você ainda fala. É a alternativa open source ao Skydive da OpenAI, o vídeo que motivou esta adição. Funciona com qualquer modelo pelo formato `fornecedor:modelo`: OpenAI, Anthropic, Gemini, OpenRouter, **Ollama**, LM Studio, vLLM ou servidor compatível com OpenAI. Um modelo rápido separado cuida de decisões simples, e o modelo grande só planeja.

| Peça | Detalhe (segundo o README do projeto) |
|---|---|
| Plataformas | **macOS 14+ em Apple silicon** (app completo); **Windows** (MSI, ainda sem assinatura) e **Linux** (AppImage) em **prévia** |
| Cérebro | Python 3.11+ |
| App | Swift nativo no Mac, com captura de tela pelo sistema |
| Modelos | nuvem (com chave) ou local; modo **Demo** roteirizado, sem chave e sem rede |
| Outros agentes | expõe ferramentas por MCP |
| Segurança | tecla Esc duas vezes para parar, confirmação antes de ações irreversíveis, nunca lê campo de senha |

## Para que serve no nosso fluxo

- Fazer o que o Jarvis caseiro não fazia: **ver a tela e agir nela** (clicar, digitar), não só apertar atalhos.
- Referência de arquitetura de "agente de computador" com voz (o Jarvis caseiro do Arsenal, de 17/12, foi desinstalado do PC do usuário).

## Cautelas

1. **Windows é prévia.** O foco do projeto é o Mac. Pelo README, as prévias de Windows e Linux funcionam sobretudo pelo terminal (`freefall client`, `freefall brain`); não verifiquei se o app gráfico completo existe no Windows.
2. **A tela sai do PC.** Com modelo na nuvem, **a tela inteira** (e a voz) vai para o provedor escolhido, enquanto ele roda. Só um modelo **local** (`ollama:<modelo>`) mantém tudo na máquina. Há modo privado (uma janela só) e exclusão de apps (por exemplo, gerenciador de senhas). O README diz que não há telemetria própria.
3. **Modelo local numa RTX 2060 (6 GB) é fraco para isso.** Usar a tela exige um modelo de **visão**; os pequenos que cabem na placa erram muito ao localizar onde clicar. Uso sério provavelmente pede chave de nuvem (custo e privacidade). Isto é avaliação, não medição.
4. **Ele controla mouse e teclado** no modo `--live`. A própria documentação alerta para **injeção de prompt** (uma página maliciosa pode instruir o agente). Não deixar rodando com banco, e-mail ou contas abertas.
5. **Projeto de dias de vida.** A versão 0.3.0 saiu em 17/12/2026. Contagens de estrelas divergem entre as fontes (de ~2,6 mil a ~11 mil) e o slogan "#1 alternativa open source" é marketing: **não verificado**.
6. **Instalador `curl ... | sh`** (hospedado no GitHub Pages do projeto). Segundo o README ele confere o SHA-256 antes de instalar, mas **não foi lido nem executado aqui**. Prefira o MSI da página de releases, depois de conferir, ou construir a partir do código.
7. **Os logs guardam texto.** `runs/*.jsonl` registra pedidos, texto digitado e respostas do modelo; manter privado.

## Piloto proposto (nada feito ainda)

1. No Windows, instalar o **MSI** da [página de releases](https://github.com/walidboulanouar/freefall/releases/latest), de preferência numa conta de teste, sem banco nem e-mail abertos.
2. Rodar primeiro o modo **Demo** (sem chave, sem rede, sem capturar a tela) para ver o fluxo.
3. Depois testar `ollama:<modelo de visão>` e medir: acerta onde clicar? quanto demora? cabe na VRAM?
4. Só então, se o local não servir, avaliar nuvem, com **modo privado** (uma janela) e limite de gasto na chave.
5. Não ligar `--live` (controle de mouse e teclado) antes de confirmar que a tecla de parada (Esc duas vezes) funciona.

Fontes consultadas (secundárias, sem verificação independente de números): [Cybernews](https://cybernews.com/ai-news/skydive-alternative-freefall/), [gHacks](https://www.ghacks.net/de/2026/12/16/freefall-0-2-0-kostenlose-skydive-alternative/), [Magica](https://magica.com/news/freefall-open-source-mac-agent-model-choice).

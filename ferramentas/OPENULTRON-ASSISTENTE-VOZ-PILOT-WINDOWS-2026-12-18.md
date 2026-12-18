# Open Ultron — assistente de voz e "Pilot" que controla o PC, para Windows (18/12/2026)

- **Origem:** [codeWithNitish01/OpenUltron](https://github.com/codeWithNitish01/OpenUltron), licença **Apache-2.0** (cabeçalho do `LICENSE` conferido; o `NOTICE` informa que é obra derivada do OpenJarvis).
- **Código vinculado:** [`fontes/ferramentas/openultron`](../fontes/ferramentas/openultron), submódulo no commit `997ff41` (17/12/2026).
- **Status:** apenas adicionado ao Arsenal. **Nada foi instalado nem executado.**

## O que é

Um **fork do OpenJarvis** (o mesmo framework que já está catalogado no Arsenal) transformado em app para **Windows 10/11**: você chama "Ultron" (palavra de ativação offline), ele responde falando, e com **"pilot mode"** ele controla o mouse e o teclado para você, lendo o nome dos botões da tela como um leitor de tela. É apresentado como alternativa gratuita ao Skydive da OpenAI.

| Peça | Detalhe (segundo o README do projeto) |
|---|---|
| Voz | palavra de ativação e reconhecimento de fala offline; voz de resposta; "Voice ID" para só obedecer à sua voz |
| Pilot | controla qualquer app ou site do Windows; pede confirmação antes de apagar, enviar, comprar ou instalar; recusa digitar senha e cartão; Esc duas vezes ou mexer o mouse para parar |
| Ferramentas | clima, busca na web, lembretes, Google Calendar, Gmail (ler e rascunhar), memória, arquivos, "o que há na minha tela" com modelo de visão **local** |
| Modelos | por padrão modelos gratuitos de nuvem (NVIDIA Nemotron/OpenRouter, via um roteador local chamado OmniRoute); **Ollama local** como reserva, com modelo que "roda em GPU de 4 GB" |
| Requisitos | Windows 10/11, `uv`, Node.js 22+, microfone, chave gratuita da NVIDIA |
| Extras | HUD de ficção científica, Telegram, modo "humanoide" |

## Por que é relevante para nós

- É o que **mais se aproxima do pedido do Jeff**: voz, nome de ativação, ver a tela e agir nela, **em Windows**. O Freefall (catalogado hoje) é macOS-first; este é Windows-first.
- Parte do que ele faz já é o que o nosso kit caseiro tentou (voz, visão de tela, abrir apps), só que pronto e mantido por outra pessoa.

## Cautelas

1. **Projeto de dias de vida e de um autor só.** A contagem de ~119 estrelas vem de um site de listagem de terceiros, **não verificada**. Os slogans ("um repositório vence três apps", "alternativa ao Skydive") são marketing; **não comparamos com o Skydive nem medimos nada**.
2. **A avaliação de segurança é do próprio autor.** O `SECURITY-ASSESSMENT.md` descreve como alvo "a aplicação do próprio autor"; **não é auditoria independente**. Ele relata que removeu telemetria herdada (PostHog, Supabase, verificação de atualização).
3. **Por padrão, o texto dos seus pedidos vai para um modelo gratuito de nuvem.** O README diz que chaves, códigos e cartões são removidos antes de ir à nuvem. O Pilot envia à IA os **nomes** dos botões e, para ícones sem nome, **uma imagem da janela** a um modelo de visão de nuvem. Só o modo local (Ollama) mantém tudo no PC, e o próprio README admite que o Pilot precisa de um modelo para planejar.
4. **Controla mouse e teclado.** Risco de **injeção de prompt** (uma página pode instruir o agente). Não usar com banco, e-mail ou contas importantes abertos.
5. **Conectores pessoais.** Google Calendar e Gmail pedem acesso à conta. Não conectar contas reais no piloto.
6. **Herdou os comandos de mineração de cripto do OpenJarvis.** Confirmado no código: `ultron mine` e `ultron pearl` continuam registrados na CLI (`src/ultron/cli/__init__.py`) e há um módulo `src/ultron/mining/`. **Não executar.**
7. **GPU de 6 GB:** o modelo local reserva pode ser fraco para planejar cliques. Avaliação minha, não medição.
8. **Instalação com vários componentes:** `uv sync` com 4 extras e `npm install`, mais uma chave. Há também um instalador `curl ... | bash` no projeto (voltado a Mac/Linux), que **não foi lido nem executado**. Ler antes de rodar qualquer script.
9. **Nome:** "Ultron" é um personagem de terceiros. O projeto diz não ser afiliado à OpenAI nem aos autores do OpenJarvis; uso apenas como referência pessoal.

## Piloto proposto (nada feito ainda)

1. Num diretório separado, seguir o "Quick start" do projeto **sem conectar Gmail/Calendar** e sem chave de nuvem; começar só com **Ollama local**.
2. Testar o Pilot no que é inofensivo: abrir a Calculadora e somar 12 + 30, como no demo do projeto.
3. Medir: tempo da resposta falada, se a palavra "Ultron" ativa por engano, uso de VRAM e RAM, e se o Esc duas vezes realmente interrompe.
4. Só depois, avaliar a chave gratuita de nuvem, sabendo que o texto dos pedidos vai para lá.
5. Comparar com o Freefall (que só vale no Windows em prévia) antes de adotar qualquer um.

Fontes consultadas (secundárias): [listagem do OpenUltron](https://skillsllm.com/skill/openultron).

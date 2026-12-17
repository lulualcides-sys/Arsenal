# Jarvis no PC (OpenJarvis + controle do Windows)

Assistente local para Windows: você pede em linguagem natural (digitando ou falando) e ele responde ou age no PC.
Usa o **OpenJarvis 1.0.4** (inalterado, em `fontes/ferramentas/openjarvis`) com o **Ollama**, mais duas extensões deste kit:

| Extensão | O que faz |
|---|---|
| `jarvis_pc` (servidor MCP) | clima de Mongaguá, próxima/anterior aba, trocar janela, abrir apps/sites da lista, volume, mídia, data/hora, **ver a tela quando você pedir** |
| `jeff_voz` | você segura **F9**, fala "Jeff, ..." e solta; reconhecimento de fala local (Whisper, CPU) |

Tudo do OpenJarvis continua disponível (código, pesquisa, memória, agendamento...). Este kit só acrescenta.

## Estado honesto

- **Verificado (Linux, na nuvem):** a lógica das ferramentas, o servidor MCP respondendo por stdio e o laço de voz com peças falsas — testes automatizados (`pytest`).
- **NÃO verificado (só o seu PC prova):** `instalar.ps1`, conversa do `qwen3:8b` escolhendo as ferramentas, trocar aba, tecla F9, microfone/Whisper em português, descrição de tela pelo `gemma3:4b`, clima real (a internet da nuvem não alcança o Open-Meteo).
- O script `instalar.ps1` não pôde ser executado nem validado por PowerShell aqui. Se der erro, copie a mensagem.

## Instalar

No PowerShell, dentro de `toolkits\jarvis`:

```powershell
.\instalar.ps1
```

Ele instala `uv` e Ollama (via winget, se faltar), baixa `qwen3:8b` e `gemma3:4b`, cria o ambiente isolado `.venv-jarvis`, instala `OpenJarvis==1.0.4` e este kit, faz **backup** da sua `config.toml` atual, grava uma `config.toml` nova (modelo `qwen3:8b`, agente `native_react`) e liga o servidor MCP. Pode rodar de novo sem problema. Não conecta Gmail/Drive e nunca usa `jarvis mine`/`pearl` (mineração).

Editar nome, cidade, apps e sites permitidos: `jarvis_pc\config.py`.

## Roteiro de teste (5 minutos) — rode e me conte os resultados

Use o `jarvis.exe` dentro de `.venv-jarvis\Scripts`. O agente que usa as ferramentas com o modelo de 8B é a incógnita: comece por `native_react` e, se ele não chamar as ferramentas, tente `orchestrator` (`$env:JEFF_AGENT="orchestrator"` vale para a voz).

| # | Faça | Esperado |
|---|---|---|
| 1 | `jarvis doctor` | Python OK e Ollama acessível |
| 2 | `jarvis ask --agent native_react "quantos graus está hoje?"` | temperatura plausível e a cidade **Mongaguá** |
| 3 | `... "como vai ser o dia de amanhã?"` | máxima, mínima e chance de chuva |
| 4 | Com o navegador aberto em 2+ abas: `... "vai para a próxima aba"` | a aba muda |
| 5 | `... "abre o youtube"` | abre o YouTube. Teste também `"abre o cmd"` → deve **recusar** |
| 6 | Abra um vídeo, rode `python -m jeff_voz`, segure F9 e diga *"Jeff, o que você acha do que estou vendo?"* | descrição coerente com a tela e uma opinião |
| 7 | Abra o site de um banco e repita o item 6 | **recusa** por privacidade (não captura) |
| 8 | Anote: tempo de resposta, se escolheu a ferramenta certa, erros | — |

## Limites

- Ele vê **um print do instante**, não o vídeo em movimento nem o áudio. A "opinião" sobre um vídeo vem do título da janela e do que aparece na imagem.
- Modelos de 8B/4B erram mais que os de nuvem; pode escolher a ferramenta errada ou responder mal em português.
- Placa de 6 GB: o Ollama mantém um modelo por vez (`OLLAMA_MAX_LOADED_MODELS=1`), então a primeira resposta de visão demora alguns segundos a mais para trocar de modelo.
- Escuta contínua com "Jeff" como palavra de ativação não está nesta versão (mantém o microfone sempre aberto). Hoje é por tecla.
- Gestos com a mão/câmera: fora do escopo.
- O OpenJarvis é Alpha; a versão está fixada em 1.0.4 de propósito.

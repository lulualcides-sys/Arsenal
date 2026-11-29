# CasaFlow — escritório virtual de agentes para automação imobiliária

Python (somente biblioteca padrão) + SQLite + Three.js (embutido em `web/vendor`, MIT) + ADB + Ollama.
Nenhuma dependência Python para instalar.

## Rodar (Windows)
```
copy config.example.json config.json
python -m casaflow.server
```
Abrir http://127.0.0.1:8765 · Testes: `python -m unittest tests.test_core -v`

Pré-requisitos externos (gratuitos): Python 3.11+, [platform-tools (adb)](https://developer.android.com/tools/releases/platform-tools) no PATH,
[scrcpy](https://github.com/Genymobile/scrcpy) (espelho 60 fps, opcional), [Ollama](https://ollama.com) com `ollama pull qwen2.5vl:7b`
(~6 GB; cabe nos 6 GB da RTX 2060 apertado — se faltar VRAM, testar `qwen2.5vl:3b`). Acentos via ADB exigem o app
open source **ADBKeyboard** como teclado ativo (`input text` do Android não aceita acentos).

## O que existe e foi testado
| Parte | Estado |
|---|---|
| Escritório 3D (3 andares, 6 agentes com identidade, animação por estado, clique abre tarefas) | ✅ renderizado em Chromium |
| Painel: estado de cada agente, USB, Android, Ollama, modelo, contadores, histórico | ✅ dados reais da API |
| INICIAR / PAUSAR / CONTINUAR / INTERROMPER (kill switch bloqueia toda ação ADB) | ✅ teste automatizado |
| Pipeline Radar→Captador→Fotógrafo→Conferente→Guardião, SQLite, dedup por URL+código e hash de foto | ✅ testado contra site **sintético** |
| Conferente reprova falta de título/preço/descrição/fotos e divergência com o portal | ✅ teste |
| Publicador: envia fotos ao celular, entrega texto original, verifica tela com visão; Guardião rebaixa “sucesso” sem evidência | ✅ teste com ADB/Ollama falsos |

## NÃO verificado ainda
- **Portal real**: o ambiente de desenvolvimento não tinha acesso ao site. Os extratores são heurísticos
  (JSON-LD, `og:`, rótulos em português). Primeiro passo no seu PC: rodar um ciclo e conferir os campos;
  ajustar `PADRAO_LINK_IMOVEL` e `_rotulo` em `casaflow/scraper.py` se necessário.
- ADB, scrcpy, Ollama e RTX 2060 reais.

## Decisão sobre o Facebook (importante)
O Publicador **não toca em “Publicar”**. Ele prepara (fotos no celular + texto original) e o humano confirma;
depois a tela é verificada pelo modelo de visão e só então o registro vira `confirmado`, com screenshot de evidência.
Motivo: postagem automatizada em grupos viola os Termos da Meta (automação não autorizada / spam) e a punição
típica é bloqueio da conta — perder a conta custa muito mais que um toque manual. A alternativa oficial para
**Página** é a Graph API (`/{page-id}/photos`); grupos não têm API de publicação desde 2024.

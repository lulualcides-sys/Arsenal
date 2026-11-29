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
| Publicador autônomo no app (árvore de UI + visão), limites de ritmo, evidência obrigatória | ✅ testado em celular simulado |
| Ollama: baixar modelo pelo painel (“Preparar modelo”), descarregar da VRAM após publicar | ✅ código; ❌ não testado com Ollama real |

## NÃO verificado ainda
- ~~Portal real~~ **validado em 29/11/2026**: leitor específico da plataforma do site (seção “Detalhes do imóvel”,
  JSON-LD e mensagem de contato). Radar percorre o catálogo (`?page=N`, ~74 páginas, ~1.300 imóveis, 1 s entre páginas).
  Fotos originais vêm de `vault.imob.online` (sem a versão reduzida). Observação: muitas fotos do portal já são pequenas
  (ex.: 345×768) — é o arquivo que a imobiliária enviou; não há versão maior.
- ADB, scrcpy, Ollama e RTX 2060 reais.

## Publicação no Facebook (fase 4/6) — automática
O Publicador opera o app do Facebook no celular sozinho: limpa a galeria do CasaFlow, envia as fotos, abre o app,
busca o grupo pelo **nome exato** (cadastrado no painel em “+ Grupo”), escreve o texto original, seleciona as fotos,
toca em Publicar e só registra `confirmado` se o post aparecer no feed (fora do editor) — ou se o modelo de visão
confirmar. Screenshot de evidência sempre salvo em `dados/evidencias/`.

Como o operador enxerga a tela: **árvore de interface do Android** (`uiautomator dump`: texto e coordenadas exatas)
como método principal; **visão no Ollama** como plano B para localizar botões e para a verificação final.
Modelos de visão de 7B erram coordenadas com frequência — por isso não são o método principal.

Proteções da conta (ajustáveis em `config.json`):
- `limites.max_por_dia` (10) e `limites.intervalo_min_s` (600): o risco não é a Meta “ver o ADB” — é o padrão
  de comportamento: o mesmo anúncio em vários grupos em sequência rápida aciona o filtro de spam mesmo se for você no dedo.
- `pausa_humana_s`: pausas aleatórias entre toques.
- Se aparecer verificação de segurança/limite da Meta, a equipe **pausa** e aguarda você (não contorna).

Textos da interface ficam no dicionário `FB` em `casaflow/operador.py`. Se o app mudar um rótulo
(ex.: “Escreva algo…”), ajusta-se ali.

## Testes
`python -m unittest tests.test_portal_real tests.test_core tests.test_android -v` — 19 testes (3 com páginas reais do portal salvas em `tests/fixtures`). `tests/celular_simulado.py` emula
os comandos adb reais (tap, input text, keyevent, swipe, uiautomator dump, monkey, push, ADBKeyboard),
cobrindo: publicação com acentos e fotos, grupo abaixo da dobra, campo de busca com texto antigo, botão
Publicar que não responde (não vira sucesso), tela de verificação da Meta (pausa a equipe), galeria incompleta,
plano B por visão, interrupção no meio da operação, limite diário e fluxo portal → 2 grupos sem republicar.

**Limite honesto:** o simulado reproduz a lógica, não o app real do Facebook. Os rótulos e o layout reais
só serão validados no seu celular.

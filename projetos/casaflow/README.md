# CasaFlow — escritório virtual de agentes para automação imobiliária

Python (somente biblioteca padrão) + SQLite + Three.js (embutido em `web/vendor`, MIT) + ADB + Ollama.
Nenhuma dependência Python para instalar.

## Rodar (Windows)
1. Baixe o repositório e abra a pasta `projetos/casaflow`.
2. Conecte o celular por USB com a **Depuração USB** ativada (Configurações › Sobre o telefone › toque 7× em
   “Número da versão” › Opções do desenvolvedor › Depuração USB) e aceite “Permitir depuração” na tela do celular.
3. Dois cliques em **`instalar.bat`**: instala Pillow, adb (platform-tools oficial do Google, dentro de `ferramentas/`),
   Ollama (winget), baixa o modelo (~6 GB), instala o ADBKeyboard no celular e roda o diagnóstico.
4. Dois cliques em **`iniciar.bat`**: abre o painel em http://127.0.0.1:8765.

A qualquer momento: `python -m casaflow.diagnostico` mostra o que está pronto e como corrigir o que falta
(celular, Facebook, teclado de acentos, leitura de tela, Ollama, modelo, GPU, portal).
Testes: `python -m unittest tests.test_marketplace tests.test_curador tests.test_portal_real tests.test_core tests.test_android` (50 testes)

**Primeiro teste no celular — recomendado:** cadastre **um** grupo de teste seu (ou um grupo vazio criado por você),
deixe `limites.max_por_dia` em 1 e acompanhe a tela. Os rótulos do app (“Escreva algo…”, “Publicar”) ficam em
`FB` em `casaflow/operador.py`; se o app do seu celular usar outro texto, é ali que se ajusta.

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

## Curador — só publica o que vale a pena
Agente 07. Roda depois do Conferente e define **o que** sai e **com quais fotos**.

**Nota de oportunidade (0–100)**, sempre com os motivos visíveis no painel “🏆 Oportunidades”:
| Critério | Peso | Como |
|---|---|---|
| Preço/m² vs mercado | até 50 | Mediana de R$/m² do mesmo tipo, cidade e finalidade (venda/locação) no catálogo do portal (mín. 5 comparáveis; senão neutro = 20). Casa/apto usam área construída/útil; terreno/chácara usam área total — nunca mistura |
| Fotos boas | 15 | Quantidade de fotos aprovadas (até 8) |
| Qualidade das fotos | 20 | Média das 6 melhores |
| Ficha completa | 15 | Dormitórios, banheiros, vagas, bairro, descrição |

- Preço/m² abaixo de 50% da mediana gera só um **aviso** (⚑) no painel — o portal é a fonte oficial, então publica.

**Interpretação da descrição** (`curador.interpretar`): lê a descrição original e extrai entrada, nº e valor das
parcelas, saldo devedor, valor à vista/financiado/permuta, “Valor Total do Imóvel”, condições aceitas (financiamento,
FGTS, entrada + parcelas direto, permuta, carro, carta de crédito) e documentação (escritura definitiva, contrato,
cessão de direitos). A comparação de preço usa o **custo real**:
- preço do site = entrada → custo = entrada + parcelas; se o total não for informado, não compara (neutro). O post
  mostra “Entrada de R$ …”, não o valor solto.
- saldo devedor a quitar → custo = preço + saldo.
- “Valor Total” da descrição ≠ preço do site → ⛔ **não publica** (o post sairia com dois preços).
  Para publicar mesmo assim: `publicar_com_divergencia: true`.
Real (29/11): 11.475 “R$ 550 mil” era R$ 200 mil + 100×4.999 = R$ 699.900 → caiu de oportunidade para 15% acima
da mediana; 11.794 R$ 160 mil + R$ 36 mil de saldo = R$ 196 mil; 12.013 e 12.009 com divergência site × descrição.
- Só publica com `nota_minima` (75) e pelo menos `min_fotos` (3) fotos aprovadas; a melhor nota sai primeiro.

**Fotos**: resolução, iluminação, contraste e nitidez (Pillow). Reprova foto escura, estourada, borrada, minúscula
ou chapada. Ordem de envio = melhor nota primeiro (a 1ª vira capa). Calibrado com fotos reais do portal:
nitidez das reais ≥ 155, das borradas artificialmente ≤ 53 → corte em 90.
Com Ollama ligado, a nota também inclui a **atratividade** avaliada pelo modelo de visão (fachada/vista/lazer valem
mais que banheiro/corredor): 40% técnica + 60% visão. Sem Ollama, só a nota técnica (o painel avisa).

**Teste real (29/11/2026, 55 imóveis, 980 fotos do portal):** corte 75 → 18 imóveis publicáveis, todos com
preço/m² real abaixo da mediana (melhor: casa em Itanhaém 41% abaixo); 2 bloqueados por divergência de preço; 14 fotos
reprovadas (desfocadas/sem contraste). O teste revelou e corrigiu 3 bugs: área do terreno usada como área da casa,
“63.55 m²” lido como 6.355, e aluguel comparado com venda.

Dependência nova: `pip install pillow` (gratuita, única dependência Python).

## Publicação no Marketplace + grupos (fluxo principal)
Caminho no app (prints do usuário, 29/11/2026): **Marketplace › Vender › Criar classificado › Imóvel residencial para
venda ou locação › formulário (“Para venda”, tipo, quartos, banheiros, preço, endereço, descrição, detalhes) › Avançar ›
“Anunciar em mais locais” (Marketplace + grupos) › Postar**. Um anúncio por imóvel,
compartilhado nos grupos marcados (não um post por grupo).

O formulário é preenchido só com dados do portal: fotos (ordem da curadoria, capa primeiro), tipo de propriedade
(Casa/Apartamento…), quartos, banheiros, preço (se o campo existir; senão vai na descrição e o histórico avisa),
endereço (bairro + cidade, escolhendo a sugestão do app), descrição original, m², IPTU, condomínio e vagas.
Campo ausente no portal fica em branco. Na tela final, só toca nas caixas que ainda não estão marcadas e confere o
resultado; grupo não encontrado é registrado no histórico e o anúncio sai nos demais.

O app lembra os grupos marcados da última vez; o sistema só marca os que você cadastrou e nunca desmarca nada.
Sem grupos cadastrados, publica com a seleção que já estiver na tela.

**Já publicados à mão:** coloque os códigos em `ja_publicados` no `config.json` (ex.: `["12.025"]`) e o sistema
nunca os publica.

Configuração: o destino “Marketplace” é criado automaticamente (`usar_marketplace: true`). Cadastre no painel os
grupos com o **nome exato** como aparecem na tela de Publicar. Rótulos do app ficam em `MKT` em `casaflow/operador.py`.

## Publicação em grupo (fluxo antigo, usado só se `usar_marketplace` for false)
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

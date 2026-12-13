# rea-video — engenharia reversa de vídeos, plano a plano (13/12/2026)

- **Origem:** [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video), licença **Apache-2.0** (arquivos `LICENSE` e `NOTICE`).
- **Código vinculado:** [`fontes/ferramentas/rea-video`](../fontes/ferramentas/rea-video), submódulo no commit `79840bd` (10/12/2026).
- **Status:** apenas adicionado ao Arsenal. **Nada foi instalado nem executado.** Os números de precisão abaixo são do autor, não foram reproduzidos por nós.
- **Relação com o REA:** é um projeto **diferente** do [REA principal](REA-PRINCIPAL.md) (`morluto/rea`). O README cita o REA apenas como inspiração.

## O que é

É uma CLI em Python (`rea-video`), com uma skill para Claude Code, Codex e Antigravity. Ela pega um vídeo e decide, plano a plano, se ele foi **filmado, gerado por IA, feito em 3D/animação ou montado em código** (Remotion, telas de interface, tipografia animada). Depois monta um **plano para refazer** o vídeo.

Cada análise gera duas saídas:

- `report.html` / PDF, para pessoas: como o vídeo foi feito e como recriá-lo.
- `VIDEO.md`, para agentes: formato aberto em camadas (cartão → visão geral → linha do tempo → um arquivo por plano), feito para gastar menos tokens.

| Detecta | Exemplos |
|---|---|
| Visual | filmagem real, vídeo de IA, avatar com sincronia labial, 3D/animação, código/template, gravação de tela, material misto |
| Câmera e luz | posições de câmera, enquadramento, movimentos, 12 esquemas de iluminação, cor |
| Edição | cortes, ritmo, se os cortes caem na batida |
| Texto | legendas com tempo (exporta SRT/ASS), cor, contorno e entrada do texto, stickers |
| Áudio | voz humana ou de IA, música de IA ou de biblioteca, BPM, efeitos sonoros em trilha separada |
| Refazer | prompt reverso por plano, agrupamento em gerações conforme o modelo de vídeo escolhido (padrão: MiniMax H3) |

## Requisitos

- Python ≥ 3.10 e ffmpeg.
- Dependências: numpy, opencv-python-headless, Pillow, PyYAML, videomd, onnxruntime.
- **Downloads no primeiro uso:** separação de áudio (UVR MDX-Net ~67 MB + BandIt v2 ~149 MB). Os extras opcionais `ocr` e `asr` (SenseVoice ~160 MB + ~35 MB) baixam mais.
- **Modo sem nenhum modelo pago:** funciona offline e é gratuito. Um modelo de visão (Gemini ou Doubao) é opcional e cobrado pelo provedor.

## Instalação (quando formos testar)

```bash
# Claude Code
claude plugin marketplace add JuneYaooo/rea-video
claude plugin install rea-video@rea-video

# Ou a CLI direto do submódulo, num ambiente virtual
python3 -m venv .venv && .venv/bin/pip install fontes/ferramentas/rea-video
.venv/bin/rea-video prefs lang en   # relatórios em inglês (o padrão aceita chinês ou inglês)
```

## Para que serve no nosso fluxo

- **GTA-6-clips / Nexus Clips BR e WildVox:** dissecar vídeos que viralizaram (ritmo, cortes na batida, estilo de legenda, ganchos) para produzir versões **com material próprio**.
- **Kit de animação e vídeo com IA** ([ficha](KIT-ANIMACAO-VIDEO-IA-18-FERRAMENTAS-2026-12-08.md)): quando o veredito é "código", o plano sai pronto para Remotion, já catalogado no Arsenal.
- **Escolher o modelo mais barato:** o plano agrupa os planos por capacidade do modelo e mostra quando nem é preciso gerar vídeo (filmar com o celular ou montar em código).

## Precisão declarada pelo autor (não verificada)

| Modo | Vídeos originais (holdout) | Vídeos recomprimidos de plataforma |
|---|---|---|
| Só ferramentas (offline, grátis) | 99,6% / 98,9% | 88,6% |
| + modelo de visão (Gemini) | 99,6% / 99,8% | 99,6% |

Amostras pequenas (de 7 a 16 vídeos por conjunto). Vídeos baixados do TikTok, Reels etc. perdem a evidência de ruído do sensor, então sem revisão visual a precisão cai. Detalhes em `eval/RESULTS.md` no submódulo.

## Cautelas

- **Direitos:** a própria documentação diz para não repostar nem reutilizar filmagem, música, personagens ou imagem de terceiros. A ferramenta serve para estudar estrutura e técnica e refazer com material próprio, rotulando conteúdo de IA conforme as regras de cada plataforma.
- **Custos escondidos:** o modo offline é grátis. Gemini, Doubao, MiniMax e a geração automática via [capsule-cinema](https://github.com/JuneYaooo/capsule-cinema) são pagos; segundo o README, o capsule-cinema faz uma simulação grátis antes de cobrar.
- **Links patrocinados:** o README promove ChatCut e Doubao com links de indicação. Nenhum dos dois é necessário.
- **Golpe de token:** o autor avisa que não lançou criptomoeda nenhuma. Qualquer token com o nome do projeto é golpe.
- **Idioma:** tabelas de capacidade, resultados de avaliação e a skill estão em chinês. O README tem tradução para português (`i18n/README_pt.md`).
- **Projeto novo:** versão 0.1.0, com mudanças quase diárias (última em 10/12/2026). Fixe o commit ao testar.
- **Desempenho no PC (RTX 2060, 16 GB):** o modo offline usa CPU/ONNX. Não medimos tempo nem uso de memória.

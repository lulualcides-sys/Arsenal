# Kit de animação e vídeo com IA: 18 ferramentas

**Adicionado em:** 08/12/2026
**Origem da lista:** post no Instagram de @nikolassfaria (prints enviados pelo usuário). A sequência sugerida no post é *Recrie → Estilize → Anime → Sonorize → Publique*.
**Status no Arsenal:** 17 repositórios vinculados como **submódulos Git** em `fontes/ferramentas/`, cada um fixado no commit de 08/12/2026. O **EffectCraft** já estava vinculado e não foi duplicado. **Nada foi instalado, executado ou integrado.**

Estrelas e licenças foram conferidas na busca do GitHub em 08/12/2026. "Sem licença" significa que o GitHub não identificou uma licença; nesse caso, não há permissão de reutilização garantida.

| # | Ferramenta | Repositório | Licença | ★ | Para que serve | Pasta |
|---:|---|---|---|---:|---|---|
| 01 | Reanimate | [NiazMorshed2007/reanimate](https://github.com/NiazMorshed2007/reanimate) | MIT | 3,6 mil | Skill Claude Code que reconstrói uma animação quadro a quadro | `reanimate` |
| 02 | Remotion Skills | [remotion-dev/skills](https://github.com/remotion-dev/skills) | **sem licença** | 9,0 mil | Skills oficiais do Remotion para produzir vídeo com agentes | `remotion-skills` |
| 03 | Motion Design Skill | [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | MIT | 4,3 mil | Princípios de timing, easing e coreografia para agentes | `motion-design-skill` |
| 04 | Motionmaxxing | [Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) | Apache-2.0 | 2,0 mil | Skill que refina animações geradas por IA | `motionmaxxing` |
| 05 | Cinetic | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | MIT | 1,7 mil | Filmes de lançamento e motion design feitos em código | `cinetic` |
| 06 | MG Styles 15 | [Vincentwei1021/mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | MIT | 4,7 mil | 15 estilos de motion design a partir de um prompt | `mg-styles-15` |
| 07 | Huashu Art Motion | [alchaincyf/huashu-art-motion](https://github.com/alchaincyf/huashu-art-motion) | MIT | 8,5 mil | 35 estilos artísticos para animar ilustrações (documentação em chinês) | `huashu-art-motion` |
| 08 | Blender Skills | [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | MIT | 5,2 mil | Fluxos do Blender como Agent Skills | `blender-skills` |
| 09 | FFmpeg | [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg) | LGPL/GPL (conforme a compilação) | 69 mil | Codificação, conversão e exportação de vídeo | `ffmpeg` |
| 10 | Manim | [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | MIT | 43,7 mil | Animações matemáticas e diagramas em Python | `manim` |
| 11 | Anidoodle | [alexgreensh/anidoodle](https://github.com/alexgreensh/anidoodle) | Apache-2.0 | 2,9 mil | Ilustrações e loops animados escritos em código | `anidoodle` |
| 12 | React Postprocessing | [pmndrs/react-postprocessing](https://github.com/pmndrs/react-postprocessing) | MIT | 1,9 mil | Efeitos de pós-processamento (bloom, glitch e outros) para react-three-fiber | `react-postprocessing` |
| 13 | Three.quarks | [Alchemist0823/three.quarks](https://github.com/Alchemist0823/three.quarks) | MIT | 1,4 mil | Sistema de partículas e VFX para three.js | `three-quarks` |
| 14 | Librosa | [librosa/librosa](https://github.com/librosa/librosa) | ISC | 9,8 mil | Análise de áudio e detecção de batidas para sincronizar animações | `librosa` |
| 15 | WhisperX | [m-bain/whisperX](https://github.com/m-bain/whisperX) | BSD-2-Clause | 26,6 mil | Transcrição com tempo por palavra, para legendas | `whisperx` |
| 16 | Openverse | [WordPress/openverse](https://github.com/WordPress/openverse) · API `api.openverse.org/v1/` | MIT (código) | 1,0 mil | Busca de mídia com licença aberta (músicas e efeitos sonoros) | `openverse` |
| 17 | EffectCraft | [storytold/effectcraft](https://github.com/storytold/effectcraft) | Apache-2.0 | 9,7 mil | Composição de efeitos visuais em Rust | `effectcraft` (**já existia**) |
| 18 | Tweakpane | [cocopon/tweakpane](https://github.com/cocopon/tweakpane) | MIT | 4,9 mil | Painel para ajustar parâmetros de animação ao vivo | `tweakpane` |

## Usos possíveis nos nossos projetos (avaliação, nada testado)

| Projeto | Ferramentas mais úteis |
|---|---|
| **WildVox / GTA-6-clips** | WhisperX (legendas), Librosa (cortes no ritmo da música), FFmpeg (exportação), Remotion Skills e Cinetic (vídeos em código), Openverse (trilhas com licença aberta) |
| **Pokémon Torre 2** | Three.quarks (partículas dos golpes), Tweakpane (ajuste fino de VFX ao vivo), Motion Design Skill (timing e easing), Anidoodle |
| **NEXUS** | Manim (vídeos explicativos de probabilidades e métricas) |

Sobreposição com o que já estava no Arsenal: HyperFrames, Effekseer, Theatre.js, SVG.js e Friction (catálogo de 06/11/2026), além do EffectCraft e do Remotion (que estava só catalogado, como item 122).

## Cautelas

1. **Licenças:** `remotion-dev/skills` não tem licença identificada. Além disso, o próprio **Remotion exige licença paga para empresas** acima de certo porte; consulte os termos antes de uso comercial. O FFmpeg vira GPL quando compilado com componentes GPL.
2. **Openverse:** cada música ou efeito tem a sua própria licença Creative Commons, e muitas exigem atribuição ou proíbem uso comercial. Verifique item por item.
3. **WhisperX:** requer GPU para rodar com velocidade. Algumas etapas (diarização) usam modelos com termos próprios no Hugging Face.
4. **Skills de agentes** (Reanimate, Motionmaxxing, MG Styles, Huashu, Blender Skills, Cinetic): são instruções para o agente. Revise antes de instalar, porque podem executar comandos.
5. **Reanimate:** reconstruir uma animação de terceiros não dá direito de publicá-la. Use para estudar técnica, não para copiar trabalho protegido.

## Como obter o código

Os submódulos foram registrados sem baixar o código. Para baixar um específico:

```bash
git submodule update --init --depth 1 fontes/ferramentas/whisperx
```

O FFmpeg é muito grande; baixe-o só se for compilar.

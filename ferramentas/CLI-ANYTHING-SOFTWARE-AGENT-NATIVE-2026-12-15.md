# CLI-Anything — transformar qualquer software em CLI para agentes (15/12/2026)

- **Origem:** [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything), licença **Apache-2.0**, ~73,8 mil estrelas na busca de 15/12/2026.
- **Código vinculado:** [`fontes/ferramentas/cli-anything`](../fontes/ferramentas/cli-anything), submódulo no commit `34f5195` (22/09/2026).
- **Status:** apenas adicionado ao Arsenal. Nada foi instalado nem executado; os números de testes do README (ex.: "2.461 passando") **não foram verificados por mim**.

## O que é

Duas coisas num repositório só:

1. **CLI-Hub** (`pip install cli-anything-hub`): gerenciador que lista, instala e roda CLIs prontos com saída em JSON, para agentes usarem. Há pastas para mais de 80 programas, como GIMP, Blender, Inkscape, Audacity, OBS Studio, Kdenlive, LibreOffice, Obsidian, Ollama, ComfyUI, Zoom, browser, Godot e FreeCAD.
2. **Gerador de CLIs**: plugin/skill para Claude Code, Codex, OpenClaw, Pi e outros que, em 7 fases, cria um CLI novo para qualquer software a partir do código ou do caminho dele (`/cli-anything <software>`).

Requer Python 3.10+. Muitos CLIs são apenas uma casca sobre o programa real: o GIMP, o Blender ou o LibreOffice precisam estar instalados.

## Para que serve no nosso fluxo

- **Assistente de voz do PC:** é um catálogo pronto de "ferramentas" para o modelo chamar (editar imagem, cortar vídeo, controlar OBS, abrir documento) em vez de eu escrever cada uma. Combina com o plano: voz → texto → modelo escolhe ferramenta → CLI executa.
- Complementa o phone-harness: um controla o celular, este controla programas do PC.
- Referência de como estruturar ferramentas para agente (JSON, `--help` autodescritivo).

## Cautelas

- **Superfície de ataque grande:** o próprio `SECURITY.md` do projeto diz que um agente pode montar comandos sozinho a partir de entrada não confiável, e que um *prompt injection* pode passar argumentos maliciosos a ffmpeg, GIMP Script-Fu, LibreOffice etc. Para voz isso importa: texto transcrito errado vira comando.
- **Qualidade desigual:** são CLIs de comunidade para 80+ programas. Cada um precisa ser avaliado individualmente antes do uso; instalar em lote é má ideia.
- **Só os programas que você realmente usa:** instalar o Hub não exige instalar todos os CLIs. Comece com poucos.
- **Windows:** o README cita ajustes de compatibilidade e exige Git for Windows (bash) para o Claude Code; a cobertura de cada CLI no Windows varia e **não foi testada**.
- A conta de ~73 mil estrelas e os resultados de testes vêm do README/GitHub; tratar como alegação do projeto, não como garantia de qualidade.

# Homedroid: celular Android antigo como servidor doméstico

**Adicionado em:** 01/12/2026
**Projeto original:** https://github.com/sudiptacmd/homedroid (Sudipta Goswami) · site: https://homedroid.seltiv.com/
**Licença:** GPL-3.0 (conferida no `LICENSE`). Atenção: redistribuir uma versão modificada obriga a publicar o código sob a mesma licença.
**Status no Arsenal:** código vinculado como **submódulo Git** em [`fontes/ferramentas/homedroid`](../fontes/ferramentas/homedroid), commit `b24e8723ca72f5c26e3b4372ef4611c6b488c26f` (tag `v0.9.6.4-beta`, 30/11/2026). **Apenas adicionado:** nada foi instalado em celular ou PC, nem integrado aos projetos.

## O que é

Um app Android (APK, Android 10+, **sem root e sem Termux**) que transforma um celular antigo em servidor doméstico com painel web na porta 8800. Os apps Linux rodam em Alpine via proot, sem Docker.

| Módulo | Uso |
|---|---|
| SSH, terminal web, hospedagem web, deploy a partir do GitHub | Servidor pessoal na rede local |
| NAS (pendrive e microSD), Jellyfin (com codificação de vídeo por hardware), Immich, qBittorrent | Mídia e backup de fotos |
| Home Assistant | Automação residencial |
| IA local (llama.cpp, API compatível com OpenAI em `/v1`), MCP, bancos de dados | IA e dados locais |
| Tailscale / Cloudflare Tunnel | Acesso remoto |
| Homedroid Desktop (binário Rust) | Webcam sem fio, MacroPads, controle pelo PC |

## Usos possíveis nos nossos projetos (avaliação, nada testado)

| Projeto | Uso | Prioridade |
|---|---|---|
| NEXUS | Servidor local 24 h para rodar coletas com horário garantido. O GitHub Actions executou o agendamento de hora em hora só 2 a 3 vezes por dia em 26 a 29/11. Precisa de teste de estabilidade, bateria e aquecimento | P2 |
| WildVox / GTA-6-clips | NAS e Jellyfin para guardar e revisar clipes | P3 |
| Geral | IA local leve (modelos de 1,5B a 3B) como alternativa barata; qualidade inferior a modelos de nuvem | P3 |

Sobreposição no Arsenal: [OpenJarvis](OPENJARVIS-IA-LOCAL-AGENTES-2026-11-19.md) e [Colibri](COLIBRI-IA-LOCAL-2026-11-05.md) para IA local, e Coolify para hospedagem.

## Cautelas

1. **Beta (0.9.6.4).** Pode ter falhas: até a 0.9.6.2 o app travava em alguns celulares por causa do Tailscale.
2. **Segurança:** o HTTP local não é criptografado, e a senha do painel também abre o terminal web, então trate-a como uma chave SSH. Não exponha o celular na internet sem Tailscale ou Cloudflare Tunnel. O projeto declara não ter telemetria e publica revisões de segurança das versões 0.8.5 e 0.9.0.
3. **Hardware:** use bateria saudável e vigie o aquecimento. Ele não consegue limitar a carga sem root, e o economizador de bateria do Android pode matar os serviços. Para 4 a 6 GB de RAM, use poucos módulos.
4. **qBittorrent:** baixe apenas conteúdo legal.
5. **Credenciais:** não guarde no celular tokens da Bolsa de Aposta nem do NEXUS sem avaliar o risco antes.

## Como experimentar quando quiser (não executado)

1. Baixe o APK `arm64-v8a` na [página de releases](https://github.com/sudiptacmd/homedroid/releases/tag/v0.9.6.4-beta) e confira o `SHA256SUMS`.
2. Instale num celular **sem dados pessoais**, toque em **Start server** e abra `http://IP-do-celular:8800` na rede local.
3. Comece só com SSH e o painel. Meça bateria, temperatura e estabilidade por 48 horas antes de colocar qualquer serviço real.

Para obter o código no clone do Arsenal:

```bash
git submodule update --init fontes/ferramentas/homedroid
```

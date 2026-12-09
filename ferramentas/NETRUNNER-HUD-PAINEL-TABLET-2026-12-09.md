# NETRUNNER//HUD — painel cyberpunk do PC num tablet velho (09/12/2026)

- **Origem:** [matheussliver/NETRUNNER-HUD](https://github.com/matheussliver/NETRUNNER-HUD), licença **MIT**.
- **Código vinculado:** [`fontes/ferramentas/netrunner-hud`](../fontes/ferramentas/netrunner-hud), submódulo no commit `a3231b6`.
- **Status:** apenas adicionado ao Arsenal. Nada foi instalado nem executado.

## O que é

É um painel web que mostra o estado de um notebook **Linux** numa segunda tela, de preferência um tablet ou celular Android velho. O servidor é escrito só com Python, sem dependências externas, e escuta apenas em `127.0.0.1`. O tablet chega até ele por um **túnel SSH reverso** e abre a página no Chrome em tela cheia. O painel também funciona no navegador do próprio notebook.

| Painel | Mostra |
|---|---|
| CPU / MEM / DISK / NET | uso por núcleo, memória, disco e rede, com gráfico dos últimos 60 s |
| THERMAL | temperaturas, ventoinha e bateria, com alerta |
| PROC::TOP | processos; permite encerrar (só os seus, com nomes protegidos) |
| CLAUDE::LINK / AGY::LINK | limites e tokens do Claude Code e do Antigravity, e um alarme quando um agente termina ou espera |
| DOCKER / GITHUB / SYS::MAINT | containers, PRs e notificações, apt, serviços com falha |
| AUDIO::STREAM | música tocando (MPRIS) e volume |
| Só no tablet | atalhos (apps, projetos, mutar microfone e câmera, suspender/desligar) e um bloco de desenho com caneta |

## Para que serve no nosso fluxo

- Reaproveitar um celular ou tablet parado como monitor de sessões do Claude Code e do consumo de cota.
- Servir de referência de UI cyberpunk/HUD para dashboards, como o do NEXUS.

## Cautelas

- **Só para Linux:** coleta dados de `/proc`, MPRIS e systemd. No Windows ou no macOS não funciona sem adaptação.
- **Encerra processos e desliga o PC:** proteja o acesso. Mantenha a escuta só em `127.0.0.1` e o túnel SSH com chave.
- **Afirmações não verificadas:** o painel do Claude e do Antigravity lê arquivos locais dessas ferramentas, e não validei a precisão desses dados.

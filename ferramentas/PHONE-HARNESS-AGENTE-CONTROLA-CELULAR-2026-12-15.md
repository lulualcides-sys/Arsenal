# phone-harness — agente que controla um celular real (15/12/2026)

- **Origem:** [phone-harness/phone-harness](https://github.com/phone-harness/phone-harness), licença **MIT**, versão 0.3.4 (pyproject), ~7,4 mil estrelas na busca de 15/12/2026.
- **Código vinculado:** [`fontes/ferramentas/phone-harness`](../fontes/ferramentas/phone-harness), submódulo no commit `8f1e0ff` (14/12/2026).
- **Status:** apenas adicionado ao Arsenal. Nada foi instalado nem executado; funcionamento **não testado** por mim.
- **Observação:** adicionado por pedido do dono do projeto, que já o usa para postar pelo celular. Confirmar que é este repositório e não o fork `ericjuta/phone-harness`.

## O que é

CLI em Python que dá a um agente (Claude Code, Codex etc.) as ações de tocar, rolar, digitar e ler a tela de um celular real. Android usa **adb** (screenshot, entrada e árvore de acessibilidade, por USB ou Wi-Fi) e roda em macOS, Linux e Windows. iPhone só funciona via iPhone Mirroring no macOS 15+. Há também uma nuvem paga (Phone Harness Cloud).

```
phone-harness <<'PY'
open_app("Notes")
tap_text("New Note")
type_text("hello")
PY
```

## Para que serve no nosso fluxo

- Postar e operar apps pelo celular sozinho (já em uso no projeto).
- **Referência para o assistente de voz do PC:** o padrão "agente escolhe helpers, executa, lê o resultado" é o mesmo; a voz seria uma entrada nova e o PC um novo conjunto de helpers.
- Tem integração pronta para Hermes e OpenClaw (`integrations/`) e um `SKILL.md` para agentes.

## Cautelas

- **Telemetria ligada por padrão (PostHog):** um evento por execução, com id da instalação e, segundo o código, o texto da tarefa (limite de 20 mil caracteres). Desligar com `DO_NOT_TRACK=1`, `phone-harness config set telemetry false` ou `PHONE_HARNESS_TELEMETRY=0`.
- **Verifica atualização** a cada uso (`PHONE_HARNESS_NO_UPDATE_CHECK=1` silencia).
- **Alfa** (classificador do pacote: Development Status 3 - Alpha).
- **Poder total sobre o celular:** quem controla o agente controla contas logadas. Postar, pagar e enviar mensagens devem exigir confirmação humana.
- **Limites declarados pelo projeto:** OCR lê texto, não ícones; sem multitoque, câmera ou Face ID; vídeo com DRM aparece preto; celular Android com PIN precisa do usuário; conectar o celular é sempre tarefa do usuário.
- **Nuvem paga:** os recursos cloud (celulares hospedados, iMessage, reserva de iPhone com depósito de US$ 20) são opcionais e não fazem parte do uso local gratuito.
- Ainda não li `onboarding.md`, `install.md` nem os módulos `remote.py`/`transfer.py`; revisar antes de expor a máquina em rede.

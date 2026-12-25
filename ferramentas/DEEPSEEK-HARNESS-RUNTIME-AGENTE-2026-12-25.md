# DeepSeek Harness (`dsh`): runtime de agentes de código em plugins (25/12/2026)

- **Origem:** [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness), repositório oficial da DeepSeek. Licença **MIT** (conferida no `LICENSE`: "Copyright (c) 2026 DeepSeek"). Existem repositórios com nomes parecidos (`isaccanedo/deepseek-harness`, `guobaren/dsh`) que **não são o oficial**; não foram usados.
- **Código vinculado:** [`fontes/ferramentas/deepseek-harness`](../fontes/ferramentas/deepseek-harness), submódulo no commit `e018ed8` (23/12/2026), versão **0.4.0-alpha.1**.
- **Status:** apenas adicionado ao Arsenal. **Nada foi instalado nem executado** (nem `pnpm install`, nem build, nem o `dsh`).

## O que é

Um *harness* de agentes, ou seja, o runtime em volta do modelo: laço do agente, registro de ferramentas, sessões, sandbox e adaptador de modelo, tudo como plugin trocável. O `README` e o `SAFETY.md` o descrevem como **preview de desenvolvedor**, com mudanças que quebram compatibilidade. Interfaces: UI web local (`pnpm dsh web`, porta 3080), linha de comando, app desktop e SDK. O pacote base traz ferramentas de arquivo, shell, busca na web, subagentes e modo de plano. O padrão de modelo é DeepSeek, mas o provedor é configurável e dá para habilitar outros.

Estrutura vista no submódulo: 61 pacotes em `packages/`, mais `apps/` (cli, web, desktop), `python/`, `native/` e `benchmarks/`. O clone ocupa cerca de 271 MB.

## Por que é relevante para nós

- Referência de arquitetura de agente (sessões, plugins, compactação de contexto, sandbox, MCP, uso de computador), comparável ao ECC (nº 228) e ao OpenJarvis/Open Ultron.
- Pode ser uma alternativa aberta a rodar agentes com modelos DeepSeek. **Não verifiquei** se funciona bem com modelos locais no Ollama; isso exigiria teste.

## Cautelas

1. **Segurança, nas palavras do próprio projeto** (`SAFETY.md`): "não passou por auditoria de segurança e não deve ser tratado como seguro ou pronto para produção". Executa código e comandos gerados pelo modelo, carrega plugins de terceiros e acessa rede, processos, credenciais e arquivos. Recomendam VM ou contêiner descartável, privilégios mínimos e backup. **No PC do Lucas, só dentro de VM/contêiner ou pasta isolada.**
2. **Telemetria e identificador anônimo.** Há um pacote OTel (`packages/telemetry/otel`) e um UUID anônimo por instalação (`$DSH_HOME/.anonymous-user-id`), usado em telemetria, feedback e nas requisições aos gateways DeepSeek. **Não confirmei** se a telemetria vem ligada por padrão nem como desligar. A documentação indica que o ID é enviado ao gateway DeepSeek "independentemente do modo de compartilhamento de telemetria". Ler `docs/subsystems/session-telemetry.md` e testar com tráfego de rede monitorado antes de usar com dados reais.
3. **Chave de API paga.** Usar o modelo DeepSeek pela API cobra por token; preço e limites não foram verificados aqui. Evitar colocar chaves reais em ambiente de teste.
4. **Requisitos pesados.** Node `^24.22.3 || >=26.13.1` e `pnpm 11.28.5`, repositório de 271 MB e 61 pacotes. O suporte a Windows não foi verificado.
5. **Popularidade não verificada.** Fontes divergem de ~160 mil a ~244 mil estrelas. Sem verificação contra o GitHub.
6. **Instável.** Versão alpha com quebras de compatibilidade e sem aceitar PRs externos, segundo reportagens; fixar o commit ao testar.

## Piloto proposto (nada feito ainda)

1. Ler `README.md`, `SAFETY.md` e `docs/subsystems/session-telemetry.md` no submódulo.
2. Em VM ou contêiner descartável: `pnpm install`, `pnpm run build`, `pnpm dsh web --no-open`.
3. Verificar o tráfego de rede e desligar a telemetria, se houver como.
4. Dar uma tarefa pequena num repositório de teste e comparar com o Claude Code em custo e qualidade.
5. Só então decidir se vale mais que o fluxo atual.

## Fontes

- [Repositório oficial](https://github.com/deepseek-ai/deepseek-harness) e [README bruto](https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/HEAD/README.md).
- Secundárias: [The New Stack](https://thenewstack.io/deepseek-harness-open-source-plugins/), [InfoQ](https://infoq.com/news/2026/08/deep-seek-harness), [DataCamp](https://www.datacamp.com/blog/what-is-deepseek-harness).

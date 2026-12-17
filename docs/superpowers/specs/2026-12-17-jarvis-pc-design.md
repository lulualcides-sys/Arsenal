# Jarvis no PC (OpenJarvis + controle do Windows) — design curto

**Data:** 2026-12-17 · **Status:** aprovado pelo usuário na conversa (caminho "OpenJarvis como base + extensão").

## Intenção
O usuário quer um assistente tipo Jarvis no PC Windows, usado por pedido em linguagem natural, com modelo local (Ollama). Pedidos típicos: clima de hoje/amanhã em Mongaguá-SP, trocar aba do navegador, abrir programas/sites, volume/mídia. Quer **manter tudo que o OpenJarvis já tem** (código, pesquisa, memória, conectores, voz, agendamento) e acrescentar o que falta.

## Fatos verificados no código (submódulo `fontes/ferramentas/openjarvis`, commit c3ed63f)
- Já existe: ferramentas de código/arquivos/git/web/PDF/memória, agentes, canais, conectores, voz, agendador, motor Ollama.
- NÃO existe: controle de janelas/abas/teclado/mouse no Windows (só `osascript` no Mac). O navegador dele é Chromium headless separado.
- Clima nativo exige `OPENWEATHERMAP_API_KEY`.
- Aceita servidores MCP e skills (ponto de extensão).
- Tem `jarvis mine`/`pearl` (mineração): não usar.

## Objetivos
1. Instalador Windows (`instalar.ps1`): Ollama + `qwen3:8b` + OpenJarvis 1.0.4 fixado, venv isolado, sem `curl | bash`.
2. Servidor MCP próprio "jarvis-pc" com ferramentas de lista fixa: clima (Open-Meteo, sem chave, padrão Mongaguá), próxima/anterior aba (Ctrl+Tab / Ctrl+Shift+Tab), trocar janela (Alt+Tab), abrir app/site de allowlist editável, volume/mudo, play/pause/próxima, hora/data.
3. Config do OpenJarvis apontando para o Ollama e para o servidor MCP, preset inicial sem execução de código e sem contas conectadas.
4. Testes automatizados da lógica (clima com resposta simulada + um teste real de rede, allowlist, mapeamento de teclas com backend falso).
5. Roteiro de teste de 5 min para o PC real.

## Não-objetivos / anti-objetivos
- Sem comando de terminal livre no servidor MCP; sem apagar arquivos; sem conectar Gmail/Drive no início.
- Sem mineração. Sem alterar o código do OpenJarvis (submódulo intocado).
- Não afirmar "funciona" sem o resultado do teste do usuário no PC.

## Restrições
- Hardware citado no Arsenal: RTX 2060 (6 GB VRAM), 16 GB RAM → modelo 7–8B.
- Desenvolvimento em Linux na nuvem: teclas/janelas e conversa com o modelo só verificáveis no PC do usuário.
- Repositório público: nada de chaves ou dados pessoais (cidade/coordenadas ficam em config; aqui apenas Mongaguá, dado público de cidade).

## Abordagens consideradas
- A. Só OpenJarvis + extensão própria no próprio pacote: mais acoplado a um projeto Alpha.
- **B (escolhida). OpenJarvis intacto + servidor MCP separado:** mantém tudo, atualização do upstream não quebra a extensão.
- C. Jeff do zero / cérebro na nuvem: descartados (retrabalho; custo desnecessário).

## Decisões do construtor
Python 3.11+, pacote `mcp` (FastMCP) para o servidor, `pyautogui`/`keyboard` ou `ctypes` para teclas no Windows (escolher o mais estável no plano), Open-Meteo para clima. Entrega em `toolkits/jarvis/`. Primeira versão por texto; voz fica como passo posterior opcional.

## Adendo 2026-12-17 — voz e visão (pedido do usuário)
- **Voz:** push-to-talk por tecla global; reconhecimento local (faster-whisper na CPU, português); o nome do assistente ("Jeff", configurável) é removido do começo da frase; resposta por voz opcional (desligada por padrão). Escuta contínua com palavra de ativação: fora da v1.
- **Visão:** ferramenta `pc_see_screen` — só sob pedido: captura a tela, lê o título da janela ativa, descreve com um modelo de visão local no Ollama (`gemma3:4b`, configurável) e devolve texto para o modelo principal opinar. Não grava a tela em disco, não envia para a nuvem, recusa se o título da janela casar com uma lista de bloqueio (banco, senha, etc.).
- **Limite assumido:** o assistente vê um print do momento, não vídeo em movimento nem áudio. Opinião mais profunda exigiria modelo de nuvem (custo) — não incluído.
- **Fora do escopo:** gestos com a mão/câmera.

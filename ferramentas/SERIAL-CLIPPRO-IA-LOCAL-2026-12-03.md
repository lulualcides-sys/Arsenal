# Serial ClipPRO Local AI — ficha técnica e plano de teste (03/12/2026)

**Projeto original:** [denishark333/SerialClipPRO-Local-AI](https://github.com/denishark333/SerialClipPRO-Local-AI)  
**Versão descrita na documentação consultada:** 3.0.1  
**Licença declarada:** MIT (verificar também as licenças dos componentes de terceiros).

## O que faz

Aplicativo para Windows que analisa VODs do Twitch, YouTube e Kick, além de vídeos locais, e sugere momentos para gerar cortes verticais 9:16 com legendas animadas. A seleção usa Whisper para transcrição e Ollama para análise local; inclui galeria, revisão de legendas/enquadramento, exportação e aplicação opcional de marca. A publicação nas redes é manual — o app oferece atalhos, mas não publica automaticamente.

Modos de curadoria:
- **Hybrid:** combina picos de áudio com amostras distribuídas pelo vídeo; indicado pelo projeto para VODs longos.
- **Audio peaks:** avalia momentos de maior intensidade de áudio.
- **Full context:** transcreve e analisa o conteúdo inteiro; tende a demorar mais.

## Compatibilidade com o PC-alvo

PC informado: Ryzen 5 5500F, 16 GB RAM, NVIDIA RTX 2060, Windows x64.

- O instalador oficial inclui os componentes essenciais; Python e Node.js não são necessários para instalar a versão pronta.
- A aceleração NVIDIA para transcrição é opcional no instalador. A renderização tenta NVENC e possui alternativas AMD/Intel/CPU.
- A documentação recomenda Gemma 4 12B com cerca de 10 GB de VRAM; portanto, **não presumir que esse modelo rode integralmente na RTX 2060**. Começar pelo Llama 3.1 8B (documentado como opção mais leve) e observar uso de VRAM/RAM e velocidade. Mesmo assim, 16 GB de RAM podem limitar modelos locais maiores.
- O processamento é local, mas baixar modelos, obter VODs e acessar plataformas exige internet e espaço em disco. Manter o PC ligado e impedir suspensão durante o processamento.

## Plano de teste ao chegar em casa

1. Baixar o instalador Windows x64 pela seção **Releases** do repositório oficial; não baixar “Source code” como se fosse o instalador.
2. Instalar em modo padrão, selecionar Português e começar com o modelo mais leve disponível (Llama 3.1 8B); deixar Gemma 4 12B para depois de medir a memória disponível.
3. Fazer um teste curto com um vídeo local ou VOD gravado — não usar live ainda em andamento.
4. Comparar Hybrid e Audio peaks; verificar qualidade dos momentos escolhidos, cortes completos, sincronização das legendas e enquadramento 9:16.
5. Exportar poucos cortes e conferir qualidade, áudio, marca d'água e tamanho dos arquivos.
6. Registrar tempo de processamento, RAM, VRAM, temperatura e eventuais erros. Não instalar componentes extras nem alterar configurações de segurança do Windows para contornar falhas.

## Estado no Arsenal

**Apenas catalogado para teste posterior.** Nenhum instalador foi baixado, nenhum programa/modelo foi instalado e nenhum vídeo foi processado. Antes de usar, conferir a Release atual, assinatura do instalador e licenças dos componentes de terceiros. Revisar os clipes e as legendas antes de publicar.

## Fontes consultadas

- [Repositório e README oficial](https://github.com/denishark333/SerialClipPRO-Local-AI)
- [Releases oficiais](https://github.com/denishark333/SerialClipPRO-Local-AI/releases)

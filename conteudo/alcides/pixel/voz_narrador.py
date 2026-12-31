"""Voz do narrador aprovada pelo criador: pt-BR-AntonioNeural, sem ajuste de ritmo ou tom.
Uso: python voz_narrador.py "texto" saida.mp3
Requer edge-tts (pacote nao oficial do servico de voz da Microsoft)."""
import asyncio,sys,edge_tts
asyncio.run(edge_tts.Communicate(sys.argv[1],"pt-BR-AntonioNeural").save(sys.argv[2]))

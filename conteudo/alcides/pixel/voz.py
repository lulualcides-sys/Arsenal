import asyncio,sys,edge_tts,edge_tts.communicate as C
C.SSL_CTX.load_verify_locations("/root/.ccr/ca-bundle.crt")
asyncio.run(edge_tts.Communicate(sys.argv[1],"pt-BR-AntonioNeural").save(sys.argv[2]))

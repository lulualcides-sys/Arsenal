from jeff_voz import real
from jeff_voz.loop import run

if __name__ == "__main__":
    transcribe = real.make_transcribe()
    print("Carregando o modelo de voz (só na partida)...", flush=True)
    import numpy as np

    transcribe(np.zeros(real.SAMPLE_RATE, dtype="float32"))
    print("Jeff pronto. Segure F9, fale ('Jeff, ...') e solte. Ctrl+C para sair.")
    run(real.make_record(), transcribe, real.make_ask())

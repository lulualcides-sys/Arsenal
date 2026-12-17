from jeff_voz import real
from jeff_voz.loop import run

if __name__ == "__main__":
    print("Jeff pronto. Segure F9, fale ('Jeff, ...') e solte. Ctrl+C para sair.")
    run(real.make_record(), real.make_transcribe(), real.make_ask())

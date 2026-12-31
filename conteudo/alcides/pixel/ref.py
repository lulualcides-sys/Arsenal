import wave, subprocess
from piper import PiperVoice, SynthesisConfig
def faz(voz,texto,out,filtro):
    v=PiperVoice.load(voz)
    with wave.open("r.wav","wb") as w: v.synthesize_wav(texto,w,syn_config=SynthesisConfig(length_scale=1.08))
    subprocess.run(["ffmpeg","-v","error","-y","-i","r.wav","-af",filtro,out],check=True)
faz("../pt_BR-faber-medium.onnx","O motorista do meu ônibus não é gente. E todo mundo sabe. Ele só não pode descobrir que a gente sabe. No farol, ele conta os passageiros.","nat/ref_a.wav","anull")
faz("../vozes/pt_BR-jeff-medium.onnx","Tá boa a viagem, meu filho? Senta aqui na frente. Hoje você não desce, não. Fica quietinho comigo.","nat/ref_m.wav","asetrate=22050*0.84,aresample=22050,atempo=1.06")

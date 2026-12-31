import wave, json
from piper import PiperVoice, SynthesisConfig
v = PiperVoice.load("../pt_BR-faber-medium.onnx")
falas = [("O motorista do meu ônibus",.1),("não é gente.",.35),("E todo mundo sabe.",.5),("Ele só não pode descobrir",.1),("que a gente sabe.",.5),("No farol, ele conta",.1),("os passageiros com a língua.",1.0)]
audio, tempos, t = bytearray(), [], 0.3
rate = None
for f, p in falas:
    with wave.open("f.wav","wb") as w: v.synthesize_wav(f, w, syn_config=SynthesisConfig(length_scale=1.08))
    with wave.open("f.wav") as w: rate, d = w.getframerate(), w.readframes(w.getnframes())
    if not audio: audio += b"\0\0"*int(t*rate)
    dur = len(d)/2/rate; tempos.append([round(t,3), round(t+dur,3), f]); audio += d + b"\0\0"*int(p*rate); t += dur+p
with wave.open("voz.wav","wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(bytes(audio))
json.dump({"t":tempos,"fim":round(t,3)}, open("tempos.json","w"))
print(tempos, t)

# Narração (Piper pt_BR-faber), legenda e montagem. Uso: python montar.py voz.onnx
import sys, wave, subprocess
from piper import PiperVoice, SynthesisConfig
voz = PiperVoice.load(sys.argv[1])
falas = ["No ônibus que eu pego,", "o motorista não é gente.", "E todo mundo sabe.", "Ele só não pode saber", "que a gente sabe."]
dest = ["pego,", "não é gente.", "todo mundo", "não pode", "sabe."]
audio, tempos, t = b"", [], 0.0
for f in falas:
    with wave.open("fala.wav", "wb") as w: voz.synthesize_wav(f, w, syn_config=SynthesisConfig(length_scale=1.05))
    with wave.open("fala.wav") as w:
        rate = w.getframerate(); dados = w.readframes(w.getnframes())
    d = len(dados)/2/rate + 0.12
    tempos.append((t, t+d)); t += d
    audio += dados + b"\0\0"*int(0.12*rate)
with wave.open("voz.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(audio)
h = lambda x: "0:00:%05.2f" % x
ass = """[Script Info]
PlayResX: 540
PlayResY: 960
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,Bold,BorderStyle,Outline,Alignment,MarginL,MarginR,MarginV
Style: a,Inter,46,&H00FFFFFF,&H00000000,-1,1,4,2,20,20,230
[Events]
Format: Start,End,Style,Text
"""
for (a, b), f, k in zip(tempos, falas, dest):
    txt = f.replace(k, "{\\c&H00F0FF&}" + k + "{\\c&HFFFFFF&}").upper().replace("\\C&H", "\\c&H")
    ass += "Dialogue: %s,%s,a,%s\n" % (h(a), h(b), txt)
open("legenda.ass", "w").write(ass)
print("duração da fala: %.1f s" % t)
subprocess.run("""ffmpeg -v error -y -framerate 12 -i quadros/%04d.png -i voz.wav -f lavfi -i anoisesrc=color=brown:amplitude=0.12:duration=10
 -filter_complex [0:v]scale=1080:1920:flags=lanczos,fps=30,subtitles=legenda.ass[v];[2:a]lowpass=f=200[m];[1:a]apad[n];[n][m]amix=inputs=2:duration=shortest:normalize=0[a]
 -map [v] -map [a] -t 10 -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k motorista-10s.mp4""".split(), check=True)

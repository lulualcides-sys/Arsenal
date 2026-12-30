# Monta a parte 1. Uso: python montar.py pasta_das_cenas voz.onnx saida.mp4
import sys, wave, subprocess, random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from piper import PiperVoice, SynthesisConfig

img, voz, saida = Path(sys.argv[1]), PiperVoice.load(sys.argv[2]), Path(sys.argv[3]).resolve()
tmp = img / "montagem"; tmp.mkdir(exist_ok=True)
FONTE = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

def caderno():  # regras escritas com texto real, sem letras inventadas
    r = random.Random(4)
    im = Image.new("RGB", (768, 1344), (22, 26, 40)); d = ImageDraw.Draw(im)
    d.rounded_rectangle((60, 130, 708, 1214), 18, fill=(236, 228, 205))
    for y in range(330, 1180, 74): d.line((90, y, 678, y), fill=(160, 190, 215), width=3)
    d.line((140, 140, 140, 1205), fill=(205, 90, 90), width=3)
    for x in range(100, 690, 46): d.ellipse((x, 148, x + 20, 168), fill=(22, 26, 40))
    f1, f2 = ImageFont.truetype(FONTE, 96), ImageFont.truetype(FONTE, 46)
    d.text((384, 225), "REGRAS", font=f1, fill=(170, 25, 25), anchor="mm")
    for y, t in ((350, "1. Não olhar no\nretrovisor."), (510, "2. Não descer antes\nda sua vez."), (670, "3. Se ele perguntar:\n\"Tá uma delícia,\nSeu Nivaldo.\"")):
        d.multiline_text((170, y), t, font=f2, fill=(30, 35, 70), spacing=20)
    im.rotate(r.uniform(-2.5, -1.5), resample=Image.BICUBIC, fillcolor=(22, 26, 40)).save(img / "c05.png")
caderno()

# (cena, falas)
ROTEIRO = [
 ("c01", ["O motorista do meu ônibus", "não é gente."]), ("c06", ["E todo mundo sabe."]),
 ("c02", ["Ele só não pode descobrir", "que a gente sabe."]),
 ("c03", ["Ele diz que se chama", "Seu Nivaldo.", "Ele dirige de costas."]), ("c01", ["E pisca de baixo pra cima."]),
 ("c04", ["No farol, ele conta", "os passageiros com a língua."]),
 ("c05", ["A gente tem regras.", "Não olhar no retrovisor.", "Não descer antes da sua vez.", "E se ele perguntar", "se a viagem tá boa..."]),
 ("c06", ["Tá uma delícia, Seu Nivaldo."]),
 ("c07", ["Ano passado, uma moça", "puxou a cordinha", "e gritou que queria sair.", "Ele abriu a porta."]),
 ("c08", ["No outro dia, o banco dela", "tava forrado com o mesmo tecido", "do casaco que ela usava."]),
 ("c09", ["E quem senta na frente", "sou eu.", "Todo dia ele tira a bolsa", "do banco pra mim."]),
 ("c10", ["Terça-feira entrou um fiscal.", "E ninguém avisou."]),
 ("c03", ["Ele olhou pro volante,", "olhou pras costas do Nivaldo", "e falou:"]),
 ("c10b", ["Que porcaria é essa?"]),
 ("c11", ["O ônibus desligou."]),
]
audio, legendas, cenas, t = bytearray(), [], [], 0.0
for cena, falas in ROTEIRO:
    ini = t
    for i, f in enumerate(falas):
        with wave.open(str(tmp / "f.wav"), "wb") as w: voz.synthesize_wav(f, w, syn_config=SynthesisConfig(length_scale=1.17))
        with wave.open(str(tmp / "f.wav")) as w: rate, dados = w.getframerate(), w.readframes(w.getnframes())
        pausa = 0.55 if i == len(falas) - 1 else 0.12
        d = len(dados) / 2 / rate
        legendas.append((t, t + d + 0.08, f)); audio += dados + b"\0\0" * int(pausa * rate); t += d + int(pausa * rate) / rate
    cenas.append([cena, t - ini])
cenas[-1][1] += 2.0; audio += b"\0\0" * int(2.0 * rate); total = t + 2.0
with wave.open(str(tmp / "voz.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(bytes(audio))

def h(x): return "%d:%02d:%05.2f" % (x // 3600, x % 3600 // 60, x % 60)
ass = """[Script Info]
PlayResX: 1080
PlayResY: 1920
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,Bold,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV
Style: a,Inter,76,&H00FFFFFF,&H00000000,-1,1,7,2,2,90,90,430
Style: p,Inter,120,&H0000E5FF,&H00000000,-1,1,9,3,2,60,60,430
[Events]
Format: Start,End,Style,Text
"""
for a, b, f in legendas:
    ass += "Dialogue: %s,%s,a,%s\n" % (h(a), h(b), f.upper())
ass += "Dialogue: %s,%s,p,PARTE 2\n" % (h(total - 1.9), h(total))
(tmp / "l.ass").write_text(ass, encoding="utf-8")

partes, quadro = [], 0
acc = 0.0
for k, (cena, d) in enumerate(cenas):
    acc += d; n = round(acc * 30) - quadro; quadro += n
    z = f"1.0+0.14*on/{n}" if k % 2 == 0 else f"1.14-0.14*on/{n}"
    out = tmp / f"p{k:02d}.mp4"
    clipe = img / "anim" / f"{cena}.mp4"
    if clipe.exists():  # cena animada: toca em ida e volta até completar o tempo
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(clipe), "-filter_complex",
            "[0:v]fps=30,split[a][b];[b]reverse[r];[a][r]concat=n=2,loop=loop=-1:size=600,setpts=N/30/TB,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920",
            "-frames:v", str(n), "-an", "-c:v", "libx264", "-crf", "17", "-pix_fmt", "yuv420p", str(out)], check=True)
        partes.append(f"file '{out.name}'"); continue
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(img / f"{cena}.png"), "-vf",
        f"scale=2160:3840:force_original_aspect_ratio=increase:flags=lanczos,crop=2160:3840,zoompan=z='{z}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={n}:s=1080x1920:fps=30",
        "-frames:v", str(n), "-c:v", "libx264", "-crf", "17", "-pix_fmt", "yuv420p", str(out)], check=True)
    partes.append(f"file '{out.name}'")
(tmp / "lista.txt").write_text("\n".join(partes))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", "lista.txt", "-i", "voz.wav",
    "-f", "lavfi", "-i", f"anoisesrc=color=brown:amplitude=0.1:duration={total}", "-f", "lavfi", "-i", f"sine=frequency=55:duration={total}",
    "-filter_complex", f"[0:v]subtitles=l.ass[v];[2:a]lowpass=f=180[r];[3:a]volume=0.12[s];[1:a][r][s]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-16[a]",
    "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-t", str(total), str(saida)], check=True, cwd=tmp)
print("duração %.1f s" % total)

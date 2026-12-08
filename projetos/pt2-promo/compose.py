"""Monta o Reels 9:16 do Pokémon Torre 2: cortes no ritmo (librosa) + textos + FFmpeg."""
import glob
import json
import os
import subprocess
import sys

import librosa
import numpy as np

CLIPS, MUSIC, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
BATTLE_SECONDS = float(os.environ.get('CLIP_SECONDS', 9))
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
W, H, FPS = 1080, 1920, 30
TARGET = 26.0

# Roteiro: (batidas, texto principal, texto menor). None = só gameplay.
SCRIPT = [
    (4, 'POKÉMON\nTORRE 2', 'o desafio começa agora'),
    (2, None, None), (2, 'BATALHAS EM\nTEMPO REAL', None),
    (2, None, None), (2, 'GOLPES\nÉPICOS', None),
    (2, None, None), (2, 'CAPTURE\nE EVOLUA', None),
    (2, None, None), (2, '8 GINÁSIOS\n+ ELITE FOUR', None),
    (2, None, None), (2, 'MONTE SUA\nEQUIPE DE 6', None),
    (2, None, None),
    (6, 'JOGUE\nGRÁTIS', 'no navegador e no Android\nlink na bio'),
]


def probe(path):
    out = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path])
    return float(out)


def esc(text):
    return text.replace('\\', '\\\\').replace(':', '\\:').replace("'", "’").replace('%', '\\%')


# 1) Música: trecho mais energético e batidas.
track = sorted(glob.glob(os.path.join(MUSIC, 'track.*')))
track = [t for t in track if not t.endswith('.json')][0]
y, sr = librosa.load(track, sr=22050, mono=True)
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units='time')
tempo = float(np.atleast_1d(tempo)[0])
beat_len = 60.0 / tempo if tempo > 0 else 0.5
while beat_len < 0.4:  # músicas muito rápidas: conta meia batida
    beat_len *= 2
need = sum(b for b, *_ in SCRIPT) * beat_len
scale = TARGET / need
beat_len *= max(0.75, min(1.5, scale))
rms = librosa.feature.rms(y=y)[0]
times = librosa.times_like(rms, sr=sr)
window = int(TARGET / (times[1] - times[0]))
energy = np.convolve(rms, np.ones(window), 'valid')
start_guess = float(times[int(np.argmax(energy))]) if len(energy) else 0.0
start = float(beats[np.argmin(np.abs(beats - start_guess))]) if len(beats) else start_guess
print('MUSICA', json.dumps({'tempo': tempo, 'beat_len': beat_len, 'start': start}))

# 2) Clipes reais gravados.
names = json.load(open(os.path.join(CLIPS, 'clips.json')))
title = os.path.join(CLIPS, '00-title.webm') if '00-title' in names else None
battles = [os.path.join(CLIPS, n + '.webm') for n in names if n != '00-title']
cursor = {b: probe(b) - BATTLE_SECONDS + 0.6 for b in battles}
ends = {b: probe(b) - 0.2 for b in battles}

segments, k = [], 0
for idx, (nbeats, big, small) in enumerate(SCRIPT):
    dur = nbeats * beat_len
    if idx == 0 and title:
        src, ss = title, max(0.0, probe(title) - dur - 0.3)
    else:
        src = battles[k % len(battles)]
        k += 1
        if cursor[src] + dur > ends[src]:
            cursor[src] = ends[src] - BATTLE_SECONDS + 0.6
        ss = cursor[src]
        cursor[src] += dur
    seg = os.path.join(OUT, f'seg{idx:02d}.mp4')
    last = idx == len(SCRIPT) - 1
    # Fundo: o próprio gameplay ampliado, desfocado e escurecido. Frente: ação em 4:3 com "punch-in" no corte.
    fg_crop = (f"crop=iw*0.75:ih,scale=w='{W}*(1+0.12*exp(-7*t))':h='{int(W*0.75)}*(1+0.12*exp(-7*t))':eval=frame,"
               f"crop={W}:{int(W*0.75)}")
    vf = [
        f"[0:v]fps={FPS},split=2[a][b]",
        f"[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=24:2,eq=brightness=-0.28:saturation=1.3[bg]",
        f"[b]{fg_crop},setsar=1[fg]",
        f"[bg][fg]overlay=(W-w)/2:(H-h)/2{'+120' if last else ''}[v0]",
    ]
    cur = 'v0'
    if last:
        vf.append(f"[{cur}]boxblur=8:1[vb]")
        cur = 'vb'
    def lines(text, size, color, border, y0, alpha, tag):
        nonlocal_cur = []
        for j, line in enumerate(text.split('\n')):
            nonlocal_cur.append(f"drawtext=fontfile={FONT}:text='{esc(line)}':fontsize={size}:fontcolor={color}:"
                                f"borderw={border}:bordercolor=#1a1a2e:x=(w-text_w)/2:y={y0 + j * int(size * 1.15)}:alpha='{alpha}'")
        return ','.join(nonlocal_cur)
    if big:
        size = 150 if not last else 190
        y_big = 170 if not last else 260
        vf.append(f"[{cur}]{lines(big, size, '#FFD43B', 12, y_big, 'min(1,t*6)', 't1')}[t1]")
        cur = 't1'
    if small:
        vf.append(f"[{cur}]{lines(small, 62, 'white', 8, 1490, 'min(1,max(0,(t-0.25)*5))', 't2')}[t2]")
        cur = 't2'
    vf.append(f"[{cur}]fade=t=in:st=0:d=0.12:color=white,format=yuv420p[out]")
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{ss:.3f}', '-t', f'{dur:.3f}', '-i', src,
                    '-filter_complex', ';'.join(vf), '-map', '[out]', '-an', '-r', str(FPS),
                    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', seg], check=True)
    segments.append(seg)

# 3) Junta tudo e coloca a música alinhada à batida.
lst = os.path.join(OUT, 'list.txt')
with open(lst, 'w') as f:
    f.writelines(f"file '{os.path.basename(s)}'\n" for s in segments)
total = sum(probe(s) for s in segments)
final = os.path.join(OUT, 'pokemon-torre-2-reels.mp4')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst,
                '-ss', f'{start:.3f}', '-i', track,
                '-filter_complex', f"[1:a]atrim=0:{total:.3f},afade=t=in:st=0:d=0.3,afade=t=out:st={total-1.5:.3f}:d=1.5,loudnorm=I=-14:TP=-1.5[a]",
                '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                '-movflags', '+faststart', '-shortest', final], check=True)
for s in segments:
    os.remove(s)
os.remove(lst)
print('VIDEO', final, round(total, 2), 's')

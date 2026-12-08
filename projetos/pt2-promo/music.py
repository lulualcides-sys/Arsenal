"""Trilha ORIGINAL gerada por código (128 BPM, chiptune/eletrônica). Sem licença de terceiros."""
import json
import os
import sys
import wave

import numpy as np

OUT = sys.argv[1] if len(sys.argv) > 1 else 'music'
os.makedirs(OUT, exist_ok=True)
SR, BPM, BARS = 44100, 128, 20
beat = 60 / BPM
n = int(SR * beat * 4 * BARS)
t = np.arange(n) / SR
mix = np.zeros(n)
rng = np.random.default_rng(7)


def env(length, decay):
    return np.exp(-np.arange(length) / SR * decay)


def add(at, sig):
    i = int(at * SR)
    j = min(n, i + len(sig))
    mix[i:j] += sig[:j - i]


def note(freq, dur, kind='sq', decay=6, vol=0.2):
    k = np.arange(int(dur * SR)) / SR
    w = np.sign(np.sin(2 * np.pi * freq * k)) if kind == 'sq' else 2 * (k * freq % 1) - 1
    return w * env(len(k), decay) * vol


hz = lambda m: 440 * 2 ** ((m - 69) / 12)
prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
for bar in range(BARS):
    chord = prog[bar % 4]
    intro = bar < 2
    for b in range(4):
        at = (bar * 4 + b) * beat
        if not intro:  # bumbo
            k = np.arange(int(0.25 * SR)) / SR
            add(at, np.sin(2 * np.pi * (50 + 120 * np.exp(-k * 30)) * k) * env(len(k), 12) * 0.9)
        if b in (1, 3) and not intro:  # caixa
            add(at, rng.uniform(-1, 1, int(0.15 * SR)) * env(int(0.15 * SR), 25) * 0.35)
        for h in (0, 0.5):  # chimbal
            add(at + h * beat, rng.uniform(-1, 1, int(0.03 * SR)) * env(int(0.03 * SR), 120) * 0.12)
        add(at, note(hz(chord[0] - 24), beat * 0.9, 'saw', 5, 0.28))  # baixo
    for s in range(16):  # arpejo
        m = chord[s % 3] + 12 * (1 + (s // 3) % 2)
        add((bar * 4) * beat + s * beat / 4, note(hz(m), beat / 4, 'sq', 14, 0.10 if intro else 0.13))
    if bar >= 10:  # lead na 2ª metade
        for q, off in enumerate((0, 1.5, 2, 3)):
            add((bar * 4 + off) * beat, note(hz(chord[q % 3] + 24), beat * 0.6, 'sq', 4, 0.09))
mix = np.tanh(mix * 1.3)
mix /= np.abs(mix).max() * 1.05
with wave.open(os.path.join(OUT, 'track.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype('<i2').tobytes())
json.dump({'title': 'Torre 2 Rush (original)', 'creator': 'gerada por código (music.py)', 'license': 'própria',
           'bpm': BPM}, open(os.path.join(OUT, 'track.json'), 'w'), ensure_ascii=False, indent=1)
print('MUSICA_OK', round(n / SR, 1), 's')

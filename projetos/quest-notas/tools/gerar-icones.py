#!/usr/bin/env python3
"""Gera icons/ a partir do sprite do ovo (vizinho mais próximo, fundo #14122a)."""
import os
from PIL import Image
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FUNDO = (0x14, 0x12, 0x2A, 255)
SPRITE = os.path.join(RAIZ, 'assets', 'creatures', 'mon50_10.png')

def icone(tam, ocupa, destino):
    s = Image.open(SPRITE).convert('RGBA')
    s = s.crop(s.getbbox())
    alvo = tam * ocupa
    k = max(1, int(alvo // max(s.size)))  # escala inteira = pixel art nítida
    s = s.resize((s.width * k, s.height * k), Image.NEAREST)
    img = Image.new('RGBA', (tam, tam), FUNDO)
    img.alpha_composite(s, ((tam - s.width) // 2, (tam - s.height) // 2))
    img.convert('RGB').save(os.path.join(RAIZ, 'icons', destino), optimize=True)

os.makedirs(os.path.join(RAIZ, 'icons'), exist_ok=True)
icone(192, 0.78, 'icon-192.png')
icone(512, 0.78, 'icon-512.png')
icone(512, 0.55, 'icon-maskable-512.png')  # dentro da zona segura (80%)
print('ok')

#!/usr/bin/env python3
"""Gera docs/cronicas-do-reino (site do GitHub Pages) a partir do projeto.
Copia index/css/js/manifest/sw, converte imagens novas para WebP sem perdas
e ajusta o loader do jogo para ler .webp. Uso: python3 tools/publish_site.py"""
import os,shutil,glob,sys
from PIL import Image
P=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));D=os.path.join(P,'..','..','docs','cronicas-do-reino');D=os.path.abspath(D)
os.makedirs(D+'/assets/spr',exist_ok=True)
for f in('index.html','style.css','manifest.webmanifest','sw.js'):shutil.copy(os.path.join(P,f),D)
n=0
for src in glob.glob(P+'/assets/**/*.png',recursive=True):
    rel=os.path.relpath(src,P);dst=os.path.join(D,rel[:-4]+'.webp');os.makedirs(os.path.dirname(dst),exist_ok=True)
    if not os.path.exists(dst) or os.path.getmtime(dst)<os.path.getmtime(src):
        Image.open(src).save(dst,'WEBP',lossless=True,quality=100,method=6);n+=1
# ícones do manifest ficam em PNG
for ic in glob.glob(P+'/assets/icon-*.png'):shutil.copy(ic,D+'/assets/')
for j in glob.glob(P+'/assets/spr/*.json'):shutil.copy(j,D+'/assets/spr/')
js=open(P+'/game.js').read();old="i.src=src})}";assert js.count(old)==1,'loader mudou'
open(D+'/game.js','w').write(js.replace(old,"i.src=src.replace(/\\.png$/,'.webp')})}"))
print('site atualizado em',D,'| imagens convertidas agora:',n)

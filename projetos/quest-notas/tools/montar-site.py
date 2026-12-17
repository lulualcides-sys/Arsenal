#!/usr/bin/env python3
"""Monta a pasta publicável do Quest Notas (tema Pokémon REMOTO): só código + metadados, nenhuma imagem protegida.
Uso: python3 tools/montar-site.py SAIDA   (requer site-remoto/manifest.json, gerado por montar-pack-pokemon.py)"""
import json, os, shutil, sys
out = sys.argv[1]; raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); os.chdir(raiz)
shutil.rmtree(out, ignore_errors=True); os.makedirs(out + '/assets-pokemon')
for f in json.load(open('precache.json')):
    if f == './': continue
    os.makedirs(os.path.dirname(os.path.join(out, f)) or out, exist_ok=True); shutil.copy(f, os.path.join(out, f))
shutil.copy('sw.js', out + '/sw.js')
shutil.copy('site-remoto/manifest.json', out + '/assets-pokemon/manifest.json')
html = open(out + '/index.html').read()
assert '<script src="remoto.js">' in html
html = html.replace('<script src="remoto.js">', '<script>window.__TEMA="pokemon";</script>\n<script src="remoto.js">', 1)
open(out + '/index.html', 'w').write(html)
open(out + '/.nojekyll', 'w').close()
bad = [f for r, _, fs in os.walk(out) for f in fs if r.endswith(('creatures', 'pmd', 'items')) and 'assets/' not in r]
tam = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(out) for f in fs)
print('site:', out, round(tam / 1024), 'KB'); assert not bad

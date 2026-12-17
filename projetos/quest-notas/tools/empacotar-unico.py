#!/usr/bin/env python3
"""Gera um index.html único (CSS, JS e imagens embutidos) para hospedar onde só cabe 1 arquivo.
Uso: python3 tools/empacotar-unico.py SAIDA.html   (rodar a partir de projetos/quest-notas)"""
import json, base64, os, re, sys
out = sys.argv[1]
PK = '--pokemon' in sys.argv  # inclui o pacote pessoal assets-pokemon/ (só para página PRIVADA)
m = json.load(open('assets/manifest.json'))
need = set()
if not PK:
    for l in m['creatures']['lines']:
        for f in l['stages']: need.add('assets/creatures/' + f)
    need.add('assets/creatures/' + m['creatures']['egg']['file'])
for b in ['Forest_Background.png', 'Cave_Back.png', 'Lab_Background.png']: need.add('assets/backgrounds/' + b)
for f in os.listdir('assets/fx'):
    if f.endswith('.png'): need.add('assets/fx/' + f)
if PK:
    pm = json.load(open('assets-pokemon/manifest.json'))
    for l in pm['creatures']['lines']:
        for f in l['stages']: need.add('assets-pokemon/creatures/' + f)
    need.add('assets-pokemon/creatures/' + pm['creatures']['egg']['file'])
    for a in (pm['creatures'].get('anim') or {}).values(): need.add('assets-pokemon/creatures/' + a['sheet'])
    for a in (pm['creatures'].get('pmd') or {}).values(): need.add('assets-pokemon/creatures/pmd/' + a['sheet'])
    for i in pm['items']: need.add('assets-pokemon/items/' + i['file'])
else:
    for i in m['items']: need.add('assets/items/' + i['file'])
A = {p: 'data:image/png;base64,' + base64.b64encode(open(p, 'rb').read()).decode() for p in sorted(need)}
txt = {'assets/manifest.json': open('assets/manifest.json').read(), 'assets/fx/fx.json': open('assets/fx/fx.json').read()}
if PK: txt['assets-pokemon/manifest.json'] = open('assets-pokemon/manifest.json').read()
shim = """<script>
(function(){var A=%s,T=%s;window.__A=A;
var d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,get:d.get,set:function(v){d.set.call(this,A[v]||v)}});
var of=window.fetch;window.fetch=function(u,o){var k=String(u);if(T[k])return Promise.resolve(new Response(T[k],{status:200,headers:{'Content-Type':'application/json'}}));return of.call(this,u,o)};
})();</script>""" % (json.dumps(A), json.dumps(txt))
html = open('index.html').read()
html = html.replace('<link rel="manifest" href="manifest.webmanifest">\n', '')
html = html.replace('<title>Quest Notas</title>', '<title>Quest Notas</title>\n<meta name="claude:search" content="Jogo de missões em pixel art: você cria tarefas com prazo, ganha XP ao concluir, um pet monstrinho choca e evolui, e itens caem para uma coleção. Funciona como app de tarefas gamificado, tipo Tamagotchi ou RPG de hábitos.">')
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda x: '<style>' + open(x.group(1)).read() + '</style>', html)
def js(x):
    s = open(x.group(1)).read()
    if x.group(1) == 'ui-pet.js':
        s = s.replace("""'url("assets/backgrounds/' + b.file + '")'""", """'url("' + (window.__A['assets/backgrounds/' + b.file]) + '")'"""); assert '__A' in s
    if x.group(1) == 'main.js': s = s.replace("navigator.serviceWorker.register('sw.js')", "Promise.reject()")
    return '<script>' + s.replace('</script', '<\\/script') + '</script>'
html = html.replace('<script src="logic.js"></script>', ("<script>window.__TEMA='pokemon'</script>" if PK else '') + ("<script>window.__TESTE=true</script>" if '--teste' in sys.argv else '') + shim + '<script src="logic.js"></script>')
html = re.sub(r'<script src="([^"]+)"></script>', js, html)
open(out, 'w').write(html)
print(round(len(html) / 1e6, 2), 'MB')

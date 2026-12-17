#!/usr/bin/env python3
"""Monta o pacote OPCIONAL assets-pokemon/ (uso pessoal) a partir de um clone de PokeAPI/sprites.
ATENÇÃO: as imagens são © The Pokémon Company (o CC0 do repositório cobre só o código). Este pacote
NÃO deve ir para o Git público (está no .gitignore) nem ser publicado em site aberto.
Uso: python3 tools/montar-pack-pokemon.py /caminho/para/pokeapi/sprites"""
import json, os, re, shutil, sys
from PIL import Image
src = sys.argv[1].rstrip('/') + '/sprites'
PMD_CACHE = sys.argv[2] if len(sys.argv) > 2 else '/tmp/pmd-cache'
BW = src + '/pokemon/versions/generation-v/black-white/'
IT = src + '/items/'
out = 'assets-pokemon'
shutil.rmtree(out, ignore_errors=True)
os.makedirs(out + '/creatures'); os.makedirs(out + '/items')

LINES = [  # ids da Pokédex nacional (≤649, existem no BW); 3 estágios ou 2
 (1,2,3),(4,5,6),(7,8,9),(152,153,154),(155,156,157),(158,159,160),(252,253,254),(255,256,257),(258,259,260),
 (387,388,389),(390,391,392),(393,394,395),(495,496,497),(498,499,500),(501,502,503),
 (10,11,12),(43,44,45),(60,61,62),(63,64,65),(66,67,68),(74,75,76),(92,93,94),(147,148,149),(246,247,248),
 (280,281,282),(371,372,373),(374,375,376),(443,444,445),(633,634,635),(304,305,306),(328,329,330),(175,176,468),
 (179,180,181),(270,271,272),(273,274,275),(220,221,473),
 (129,130),(25,26),(41,42),(54,55),(58,59),(77,78),(79,80),(104,105),(228,229),(349,350),(300,301),(133,134),(602,603,604),
]
NAMES = {int(a.split()[0]): a.split()[1] for a in '''1 Bulbasaur,2 Ivysaur,3 Venusaur,4 Charmander,5 Charmeleon,6 Charizard,7 Squirtle,8 Wartortle,9 Blastoise,152 Chikorita,153 Bayleef,154 Meganium,155 Cyndaquil,156 Quilava,157 Typhlosion,158 Totodile,159 Croconaw,160 Feraligatr,252 Treecko,253 Grovyle,254 Sceptile,255 Torchic,256 Combusken,257 Blaziken,258 Mudkip,259 Marshtomp,260 Swampert,387 Turtwig,388 Grotle,389 Torterra,390 Chimchar,391 Monferno,392 Infernape,393 Piplup,394 Prinplup,395 Empoleon,495 Snivy,496 Servine,497 Serperior,498 Tepig,499 Pignite,500 Emboar,501 Oshawott,502 Dewott,503 Samurott,10 Caterpie,11 Metapod,12 Butterfree,43 Oddish,44 Gloom,45 Vileplume,60 Poliwag,61 Poliwhirl,62 Poliwrath,63 Abra,64 Kadabra,65 Alakazam,66 Machop,67 Machoke,68 Machamp,74 Geodude,75 Graveler,76 Golem,92 Gastly,93 Haunter,94 Gengar,147 Dratini,148 Dragonair,149 Dragonite,246 Larvitar,247 Pupitar,248 Tyranitar,280 Ralts,281 Kirlia,282 Gardevoir,371 Bagon,372 Shelgon,373 Salamence,374 Beldum,375 Metang,376 Metagross,443 Gible,444 Gabite,445 Garchomp,633 Deino,634 Zweilous,635 Hydreigon,304 Aron,305 Lairon,306 Aggron,328 Trapinch,329 Vibrava,330 Flygon,175 Togepi,176 Togetic,468 Togekiss,179 Mareep,180 Flaaffy,181 Ampharos,270 Lotad,271 Lombre,272 Ludicolo,273 Seedot,274 Nuzleaf,275 Shiftry,220 Swinub,221 Piloswine,473 Mamoswine,129 Magikarp,130 Gyarados,25 Pikachu,26 Raichu,41 Zubat,42 Golbat,54 Psyduck,55 Golduck,58 Growlithe,59 Arcanine,77 Ponyta,78 Rapidash,79 Slowpoke,80 Slowbro,104 Cubone,105 Marowak,228 Houndour,229 Houndoom,349 Feebas,350 Milotic,300 Skitty,301 Delcatty,133 Eevee,134 Vaporeon,602 Tynamo,603 Eelektrik,604 Eelektross'''.replace('\n','').split(',')}

LINES += [
 (13,14,15),(16,17,18),(19,20),(23,24),(27,28),(29,30,31),(32,33,34),(35,36),(37,38),(39,40),(46,47),(48,49),(50,51),(52,53),(56,57),(69,70,71),(72,73),
 (81,82),(84,85),(86,87),(88,89),(90,91),(95,208),(96,97),(98,99),(100,101),(102,103),(109,110),(111,112),(116,117,230),(118,119),(120,121),(138,139),(140,141),
 (161,162),(163,164),(165,166),(167,168),(170,171),(183,184),(187,188,189),(191,192),(194,195),(204,205),(209,210),(216,217),(218,219),(223,224),(231,232),
 (261,262),(263,264),(276,277),(278,279),(283,284),(285,286),(287,288,289),(290,291),(293,294,295),(296,297),(307,308),(309,310),(316,317),(318,319),(320,321),
 (322,323),(325,326),(331,332),(333,334),(339,340),(341,342),(343,344),(345,346),(347,348),(353,354),(355,356),(361,362),(363,364,365),
 (403,404,405),(408,409),(410,411),(412,413),(418,419),(420,421),(422,423),(425,426),(427,428),(431,432),(434,435),(436,437),(446,143),(447,448),(449,450),(451,452),(453,454),(456,457),(459,460),
 (504,505),(506,507,508),(509,510),(517,518),(519,520,521),(522,523),(524,525,526),(527,528),(529,530),(532,533,534),(535,536,537),(540,541,542),(543,544,545),(546,547),(548,549),
 (551,552,553),(554,555),(557,558),(559,560),(562,563),(564,565),(566,567),(568,569),(570,571),(572,573),(574,575,576),(577,578,579),(580,581),(582,583,584),(588,589),(590,591),(592,593),
 (595,596),(597,598),(599,600,601),(605,606),(607,608,609),(610,611,612),(613,614),(619,620),(622,623),(624,625),(627,628),(629,630),
]
_seen = set(); LINES = [l for l in LINES if not (l[0] in _seen or _seen.add(l[0]))]
import subprocess as _sp
_NF = PMD_CACHE + '/names.json'
_extra = json.load(open(_NF)) if os.path.exists(_NF) else {}
def _name(i):
    if str(i) in _extra: return
    r = _sp.run(['curl', '-s', '-f', '-m', '60', f'https://raw.githubusercontent.com/PokeAPI/api-data/master/data/api/v2/pokemon-species/{i}/index.json'], capture_output=True)
    if r.returncode == 0:
        for n in json.loads(r.stdout)['names']:
            if n['language']['name'] == 'en': _extra[str(i)] = n['name']
from concurrent.futures import ThreadPoolExecutor as _TP
with _TP(8) as _ex: list(_ex.map(_name, [i for l in LINES for i in l if i not in NAMES]))
json.dump(_extra, open(_NF, 'w'))
for _k, _v in _extra.items(): NAMES.setdefault(int(_k), _v)
def crop(path, dst):
    im = Image.open(path).convert('RGBA'); bb = im.getbbox()
    if not bb: return None
    im.crop(bb).save(dst); return os.path.basename(dst)
lines = []
for ids in LINES:
    st = []
    for i in ids:
        f = crop(BW + f'{i}.png', f'{out}/creatures/{i}.png')
        if not f: break
        st.append(f)
    if len(st) == len(ids): lines.append({'id': 'dex' + str(ids[0]), 'name': NAMES[ids[0]] + ' › ' + NAMES[ids[-1]], 'stages': st})
    else: print('pulando linha', ids)
egg = crop(BW + 'egg.png', f'{out}/creatures/egg.png')

# ---- animações idle (GIFs do BW): só quadros únicos na folha + sequência com durações ----
from PIL import ImageSequence
GIFS = src + '/pokemon/versions/generation-v/black-white/animated/'
anim = {}
for l in lines:
    for f in l['stages']:
        i = f[:-4]
        if not os.path.exists(GIFS + i + '.gif'): continue
        im = Image.open(GIFS + i + '.gif'); w, h = im.size
        uniq = {}; seq = []
        for fr in ImageSequence.Iterator(im):
            d = fr.info.get('duration', 100) or 100; rgba = fr.copy().convert('RGBA'); key = rgba.tobytes()
            if key not in uniq: uniq[key] = (len(uniq), rgba)
            k = uniq[key][0]
            if seq and seq[-1][0] == k: seq[-1][1] += d
            else: seq.append([k, d])
        sheet = Image.new('RGBA', (w * len(uniq), h))
        for k, fr in uniq.values(): sheet.paste(fr, (k * w, 0))
        sheet.save(f'{out}/creatures/{i}.anim.png', optimize=True)
        anim[f] = {'sheet': i + '.anim.png', 'w': w, 'h': h, 'seq': seq}
print(len(anim), 'sprites animados')

# ---- PMD SpriteCollab (CC BY-NC 4.0; a mesma fonte do Torre 2): Idle/Walk/Attack/Hurt com tempos do AnimData.xml ----
import subprocess, xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
PMD = 'https://raw.githubusercontent.com/PMDCollab/SpriteCollab/master/sprite/'
FILES = ['AnimData.xml', 'Idle-Anim.png', 'Walk-Anim.png', 'Attack-Anim.png', 'Hurt-Anim.png', 'credits.txt']
def fetch(a):
    d, f = a; dst = f'{PMD_CACHE}/{d}/{f}'
    if os.path.exists(dst): return
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    subprocess.run(['curl', '-s', '-f', '-m', '30', '-o', dst, f'{PMD}{d}/{f}'], check=False)
    if os.path.exists(dst) and os.path.getsize(dst) == 0: os.remove(dst)
dexes = sorted({int(f[:-4]) for l in lines for f in l['stages']})
with ThreadPoolExecutor(8) as ex: list(ex.map(fetch, [(f'{i:04d}', f) for i in dexes for f in FILES]))
def anim_meta(dex):
    xml = f'{PMD_CACHE}/{dex:04d}/AnimData.xml'
    if not os.path.exists(xml): return {}
    root = ET.parse(xml).getroot(); raw = {}
    for a in root.iter('Anim'):
        n = a.findtext('Name'); c = a.findtext('CopyOf')
        raw[n] = {'copy': c, 'w': int(a.findtext('FrameWidth') or 0), 'h': int(a.findtext('FrameHeight') or 0), 'd': [int(x.text) for x in a.iter('Duration')]}
    def res(n):
        a = raw.get(n); 
        while a and a['copy']: a = raw.get(a['copy'])
        return a
    return {n: res(n) for n in ('Idle', 'Walk', 'Attack', 'Hurt')}
ACT = {'idle': ('Idle', 0), 'walkR': ('Walk', 2), 'walkL': ('Walk', 6), 'attack': ('Attack', 2), 'hurt': ('Hurt', 6)}
pmd = {}; credits = []; content_h = {}; gap_px = {}
os.makedirs(out + '/creatures/pmd', exist_ok=True)
for l in lines:
    for f in l['stages']:
        dex = int(f[:-4]); meta = anim_meta(dex)
        srcf = {n: n for n in ('Idle', 'Walk', 'Attack', 'Hurt')}
        ex = lambda n: meta.get(n) and os.path.exists(f'{PMD_CACHE}/{dex:04d}/{n}-Anim.png')
        # faltando no SpriteCollab: Idle<-Walk (1º quadro), Attack<-Walk, Hurt<-Idle (1º quadro)
        for need, alt in (('Idle', 'Walk'), ('Attack', 'Walk'), ('Hurt', 'Idle')):
            if not ex(need) and ex(srcf[alt] if alt in srcf else alt):
                a2 = dict(meta[srcf[alt]]); 
                if need in ('Idle', 'Hurt'): a2['d'] = a2['d'][:1]
                meta[need] = a2; srcf[need] = srcf[alt]
        if not all(ex(srcf[n]) for n in ('Idle', 'Walk', 'Attack', 'Hurt')): continue
        sheets = {n: Image.open(f'{PMD_CACHE}/{dex:04d}/{srcf[n]}-Anim.png').convert('RGBA') for n in ('Idle', 'Walk', 'Attack', 'Hurt')}
        cw = max(meta[n]['w'] for n in sheets); ch = max(meta[n]['h'] for n in sheets)
        cols = max(min(len(meta[n]['d']), sheets[n].width // meta[n]['w']) for n in sheets)
        out_img = Image.new('RGBA', (cw * cols, ch * len(ACT))); acts = {}; rec = {}
        for r, (key, (n, row)) in enumerate(ACT.items()):
            fw, fh = meta[n]['w'], meta[n]['h']; k = min(len(meta[n]['d']), sheets[n].width // fw)
            for c in range(k):
                fr = sheets[n].crop((c * fw, row * fh, (c + 1) * fw, (row + 1) * fh))
                out_img.paste(fr, (c * cw + cw // 2 - fw // 2, r * ch + int(.8 * ch) - int(.8 * fh)))
            acts[key] = {'row': r, 'seq': [[c, round(meta[n]['d'][c] * 1000 / 60)] for c in range(k)]}
            rec[key] = {'f': srcf[n], 'fw': fw, 'fh': fh, 'k': k, 'row': row}  # receita p/ montar a folha no celular (modo remoto)
        out_img.save(f'{out}/creatures/pmd/{dex}.png', optimize=True)
        sc = max(2, round(150 / meta['Idle']['h']))
        _bb = sheets['Idle'].crop((0, 0, meta['Idle']['w'], meta['Idle']['h'])).getbbox(); content_h[f] = (_bb[3] - _bb[1]) if _bb else meta['Idle']['h']; gap_px[f] = max(0, int(.8 * meta['Idle']['h']) - _bb[3]) if _bb else 0
        pmd[f] = {'sheet': f'{dex}.png', 'cw': cw, 'ch': ch, 'scale': sc, 'gap': gap_px[f], 'cols': cols, 'rec': rec, 'actions': acts}
        cf = f'{PMD_CACHE}/{dex:04d}/credits.txt'
        if os.path.exists(cf): credits.append(f'- #{dex:04d}: https://github.com/PMDCollab/SpriteCollab/blob/master/sprite/{dex:04d}/credits.txt')
open(out + '/CREDITS-PMD.md', 'w').write('# Sprites animados: PMD SpriteCollab (CC BY-NC 4.0, uso não comercial, créditos dos artistas)\nhttps://github.com/PMDCollab/SpriteCollab\n\n' + '\n'.join(credits) + '\n')
print(len(pmd), 'sprites PMD (idle/walk/attack/hurt)')

# ---- tipos (PokeAPI/api-data) para o efeito do ataque ----
TYPES_FILE = PMD_CACHE + '/types.json'
types = json.load(open(TYPES_FILE)) if os.path.exists(TYPES_FILE) else {}
def fetch_types(i):
    if str(i) in types: return
    r = subprocess.run(['curl', '-s', '-f', '-m', '60', f'https://raw.githubusercontent.com/PokeAPI/api-data/master/data/api/v2/pokemon/{i}/index.json'], capture_output=True)
    if r.returncode == 0: types[str(i)] = [t['type']['name'] for t in json.loads(r.stdout)['types']]
with ThreadPoolExecutor(8) as ex: list(ex.map(fetch_types, dexes))
json.dump(types, open(TYPES_FILE, 'w'))
ctypes = {f: types[f[:-4]] for l in lines for f in l['stages'] if f[:-4] in types}
print(len(ctypes), 'espécies com tipo')

# ---- tamanho no palco: altura REAL da espécie (PokeAPI, dm) -> px de tela, com teto para não exagerar ----
HF = PMD_CACHE + '/heights.json'
heights = json.load(open(HF)) if os.path.exists(HF) else {}
def fetch_h(i):
    if str(i) in heights: return
    r = subprocess.run(['curl', '-s', '-f', '-m', '60', f'https://raw.githubusercontent.com/PokeAPI/api-data/master/data/api/v2/pokemon/{i}/index.json'], capture_output=True)
    if r.returncode == 0: heights[str(i)] = json.loads(r.stdout)['height']
with ThreadPoolExecutor(8) as ex: list(ex.map(fetch_h, dexes))
json.dump(heights, open(HF, 'w'))
sizes = {}
for l in lines:
    for f in l['stages']:
        h_m = heights.get(f[:-4], 10) / 10.0
        target = max(52, min(115, 95 * h_m ** 0.33))
        ch_px = content_h.get(f) or Image.open(f'{out}/creatures/{f}').size[1]
        sizes[f] = {'target': round(target), 'ch': ch_px, 'sh': Image.open(f'{out}/creatures/{f}').size[1]}
print('tamanhos:', len(sizes), 'min', min(v['target'] for v in sizes.values()), 'max', max(v['target'] for v in sizes.values()))

# ---- itens: tiers por raridade (listas explícitas + padrões) ----
names = {f[:-4] for f in os.listdir(IT) if f.endswith('.png')}
def has(*xs): return [x for x in xs if x in names]
COMMON = has('poke-ball','potion','antidote','awakening','burn-heal','ice-heal','paralyze-heal','repel','escape-rope','honey','fresh-water','soda-pop','lemonade','moomoo-milk','berry-juice','oran-berry','cheri-berry','chesto-berry','pecha-berry','rawst-berry','aspear-berry','persim-berry','leppa-berry','pokedoll','poke-doll','fluffy-tail','sweet-heart','tiny-mushroom','pearl','stardust','nugget','shoal-salt','shoal-shell','heart-scale','red-shard','blue-shard','yellow-shard','green-shard','mental-herb','power-herb','white-herb','energy-powder','heal-powder','revival-herb','energy-root','pp-up','x-defense','x-attack','x-speed','x-accuracy','x-sp-atk','x-sp-def','dire-hit','guard-spec','blue-flute','yellow-flute','red-flute','black-flute','white-flute','old-gateau','lava-cookie','casteliacone','rage-candy-bar','poke-toy','ability-urge')
berries = [n for n in names if n.endswith('-berry') and n not in ('berry-juice','berry-sweet')]
RAREB = {'lum-berry','sitrus-berry','ganlon-berry','salac-berry','petaya-berry','apicot-berry','lansat-berry','starf-berry','micle-berry','custap-berry','jaboca-berry','rowap-berry','enigma-berry','kee-berry','maranga-berry','liechi-berry'}
COMMON += [b for b in berries if b not in RAREB and not b.startswith('golden')]
RARE = has('great-ball','net-ball','dive-ball','nest-ball','repeat-ball','timer-ball','luxury-ball','premier-ball','quick-ball','dusk-ball','heal-ball','fast-ball','level-ball','lure-ball','heavy-ball','love-ball','friend-ball','moon-ball','sport-ball','park-ball','safari-ball','cherish-ball','dream-ball','beast-ball','super-potion','revive','full-heal','super-repel','max-repel','ether','elixir','silk-scarf','charcoal','mystic-water','magnet','miracle-seed','never-melt-ice','black-belt','poison-barb','soft-sand','sharp-beak','twisted-spoon','silver-powder','spell-tag','dragon-fang','metal-coat','hard-stone','black-glasses','scope-lens','wide-lens','muscle-band','wise-glasses','quick-claw','kings-rock','amulet-coin','cleanse-tag','smoke-ball','light-clay','heat-rock','damp-rock','smooth-rock','icy-rock','grip-claw','bright-powder','lax-incense','full-incense','sea-incense','odd-incense','rock-incense','rose-incense','wave-incense','luck-incense','pure-incense','soothe-bell','focus-band','macho-brace','zoom-lens','binding-band','big-root','shed-shell','destiny-knot','sticky-barb','toxic-orb','flame-orb','float-stone','air-balloon','red-card','eject-button','absorb-bulb','cell-battery','luminous-moss','snowball','weakness-policy','metronome','lagging-tail','iron-ball','ring-target','power-weight','power-bracer','power-belt','power-lens','power-band','power-anklet','exp-candy-s','exp-candy-m','bottle-cap','nest-ball') + sorted(RAREB)
RARE = list(dict.fromkeys(RARE))
EPIC = has('ultra-ball','hyper-potion','max-potion','full-restore','max-revive','rare-candy','hp-up','protein','iron','carbos','calcium','zinc','fire-stone','water-stone','thunder-stone','leaf-stone','moon-stone','sun-stone','shiny-stone','dusk-stone','dawn-stone','ice-stone','everstone','leftovers','choice-band','choice-specs','choice-scarf','focus-sash','life-orb','expert-belt','lucky-egg','exp-share','shell-bell','eviolite','assault-vest','rocky-helmet','razor-claw','razor-fang','dragon-scale','up-grade','dubious-disc','deep-sea-tooth','deep-sea-scale','protector','electirizer','magmarizer','reaper-cloth','prism-scale','helix-fossil','dome-fossil','old-amber','root-fossil','claw-fossil','skull-fossil','armor-fossil','cover-fossil','plume-fossil','jaw-fossil','sail-fossil','ability-capsule','ability-patch','exp-candy-l','exp-candy-xl','big-pearl','pearl-string','big-nugget','comet-shard','relic-copper','relic-silver','relic-gold','soul-dew','light-ball','thick-club','stick','lucky-punch','leek','deep-sea-scale','adrenaline-orb','mystic-ticket','old-sea-map','gold-bottle-cap','flame-plate','splash-plate','zap-plate')
EPIC = list(dict.fromkeys(EPIC))
plates = [n for n in names if n.endswith('-plate') and n not in ('blank-plate','flame-plate','splash-plate','zap-plate')]
megas = [n for n in names if re.search(r'(ite|ite-x|ite-y)$', n) and n not in ('eviolite','meteorite','crystallite') and not n.startswith('black-aug')]
LEG = has('master-ball','pp-max','sacred-ash','red-orb','blue-orb','adamant-orb','lustrous-orb','griseous-orb','jade-orb','rainbow-wing','silver-wing','gs-ball','dynamax-candy','max-mushrooms','oval-charm','shiny-charm','azure-flute','tera-orb','purple-nectar','pink-nectar','red-nectar','yellow-nectar','mystery-egg','lucky-egg','golden-nanab-berry','golden-pinap-berry','golden-razz-berry') + sorted(plates) + sorted(megas)
LEG = list(dict.fromkeys(LEG))
EPIC = [x for x in EPIC if x not in LEG]
RARE = [x for x in RARE if x not in LEG and x not in EPIC]
COMMON = [x for x in dict.fromkeys(COMMON) if x not in LEG and x not in EPIC and x not in RARE]
items = []
for rar, lst in (('common', COMMON), ('rare', RARE), ('epic', EPIC), ('legendary', LEG)):
    for n in lst:
        im = Image.open(IT + n + '.png').convert('RGBA'); bb = im.getbbox()
        if not bb or max(im.size) > 64: continue
        im.save(f'{out}/items/{n}.png')
        cat = 'balls' if n.endswith('-ball') else 'berries' if n.endswith('-berry') else 'plates' if n.endswith('-plate') else 'mega' if n in megas else 'stones' if n.endswith('-stone') else 'medicine' if re.search('potion|revive|heal|ether|elixir|antidote|awakening|ash|restore', n) else 'held'
        items.append({'file': n + '.png', 'category': cat, 'rarity': rar, 'px': im.size[0]})
man = {'storageKey': 'quest-notas-pokemon-v1', 'paths': {'creatures': out + '/creatures/', 'items': out + '/items/'},
       'creatures': {'lines': lines, 'egg': {'file': egg}, 'anim': anim, 'pmd': pmd, 'types': ctypes, 'sizes': sizes}, 'credits': 'Sprites animados: PMD SpriteCollab (CC BY-NC 4.0) — uso não comercial; créditos em github.com/PMDCollab/SpriteCollab', 'items': items, 'backgrounds': json.load(open('assets/manifest.json'))['backgrounds'], 'ui': 'x'}
json.dump(man, open(out + '/manifest.json', 'w'), ensure_ascii=False)
# ---- manifesto REMOTO (só metadados, nenhuma imagem): o celular baixa os sprites dos repositórios originais ----
import copy
rm = copy.deepcopy(man)
rm['paths'] = {'creatures': 'assets-remoto/creatures/', 'items': 'assets-remoto/items/'}
rm['creatures']['anim'] = {}
rm['remote'] = {'pokeapi': 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/', 'pmd': 'https://raw.githubusercontent.com/PMDCollab/SpriteCollab/master/sprite/'}
rm['credits'] = 'Sprites: PMD SpriteCollab (CC BY-NC 4.0, créditos em github.com/PMDCollab/SpriteCollab) e PokeAPI/sprites. Pokémon © Nintendo/Game Freak/Creatures. Uso pessoal, não comercial; as imagens são baixadas direto dos repositórios originais.'
os.makedirs('site-remoto', exist_ok=True)
json.dump(rm, open('site-remoto/manifest.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('site-remoto/manifest.json', os.path.getsize('site-remoto/manifest.json') // 1024, 'KB')
from collections import Counter
print(len(lines), 'linhas;', len(items), 'itens', dict(Counter(i['rarity'] for i in items)))

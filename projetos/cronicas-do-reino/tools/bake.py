#!/usr/bin/env python3
"""Compoe sprites LPC (Universal LPC Spritesheet Generator) em folhas por 'look'.
Uso: bake.py <LPC_ROOT> <OUT_DIR>   (LPC_ROOT contem spritesheets/, palette_definitions/, CREDITS.csv)"""
import sys, os, json, random, csv
from PIL import Image
ROOT, OUT = sys.argv[1], sys.argv[2]
SS = os.path.join(ROOT, 'spritesheets'); C = 128
PAL = {}
for fam in ['metal', 'cloth', 'body', 'hair']:
    d = json.load(open(f'{ROOT}/palette_definitions/{fam}/{fam}_ulpc.json'))
    PAL[fam] = {k: [tuple(int(h[i:i+2], 16) for i in (1, 3, 5)) for h in v] for k, v in d.items()}
LOOK = {}
for fam, d in PAL.items():
    for n, ramp in d.items():
        for i, c in enumerate(ramp): LOOK.setdefault(c, []).append((fam, n, i))
USED = set()
def load(rel):
    p = os.path.join(SS, rel)
    if not os.path.exists(p): return None
    USED.add(rel); return Image.open(p).convert('RGBA')
def recolor(img, fam, target):
    if not target: return img
    px = img.load(); w, h = img.size; votes = {}
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a:
                for f, n, i in LOOK.get((r, g, b), []):
                    if f == fam: votes[n] = votes.get(n, 0) + 1
    if not votes: return img
    src = max(votes, key=votes.get)
    if src == target: return img
    m = {PAL[fam][src][i]: PAL[fam][target][i] for i in range(6)}
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a and (r, g, b) in m: px[x, y] = m[(r, g, b)] + (a,)
    return img
FR = {'walk': 9, 'slash': 6, 'shoot': 13, 'spellcast': 7}
def frames(img, anim, k):
    """devolve lista de 4 linhas x n frames, cada um colado num quadro CxC"""
    fs = img.height // 4; n = img.width // fs
    return fs, n
def bake(layers, atk):
    sheet = Image.new('RGBA', ((13 if atk == 'shoot' else 9) * C, 8 * C))
    for ri, anim in enumerate(['walk', atk]):
        n_out = FR[anim]
        for z, tpl, fam, col in sorted(layers, key=lambda l: l[0]):
            img = load(tpl.format(a=anim))
            if img is None and anim != 'walk' and not tpl.startswith(('weapon', 'cape', 'shield')):
                w0 = load(tpl.format(a='walk'))
                if w0 is not None:
                    fs0 = w0.height // 4; img = Image.new('RGBA', (fs0, w0.height))
                    img.paste(w0.crop((0, 0, fs0, w0.height)), (0, 0))
            if img is None: continue
            img = recolor(img, fam, col)
            fs = img.height // 4; n = img.width // fs
            for d in range(4):
                for f in range(n_out):
                    sf = f if n == n_out else max(0, f - (n_out - n))
                    if sf >= n: continue
                    fr = img.crop((sf * fs, d * fs, sf * fs + fs, d * fs + fs))
                    sheet.alpha_composite(fr, (f * C + (C - fs) // 2, (ri * 4 + d) * C + (C - fs) // 2))
    return sheet
def L(z, path, fam=None, col=None): return (z, path + '/{a}.png', fam, col)
def W(z, path, fam=None, col=None): return (z, path, fam, col)
SKIN = ['light', 'amber', 'olive', 'taupe', 'bronze', 'brown']
HAIR = ['black', 'dark_brown', 'chestnut', 'blonde', 'ginger', 'gray', 'redhead', 'white']
CLOTH = ['red', 'blue', 'green', 'brown', 'purple', 'teal', 'maroon', 'navy', 'forest', 'tan', 'orange', 'black']
HSTYLE = ['plain', 'messy1', 'parted', 'long', 'bob', 'buzzcut', 'mop', 'spiked', 'swoop', 'unkempt', 'pixie', 'afro', 'page', 'long_tied', 'curly_short', 'dreadlocks_short']
def sword(m): return [W(140, f'weapon/sword/arming/universal/fg/{{a}}/{m}.png', 'metal'), W(9, f'weapon/sword/arming/universal/bg/{{a}}/{m}.png', 'metal'),
  W(150, f'weapon/sword/arming/attack_slash/fg/{m}.png', 'metal'), W(8, f'weapon/sword/arming/attack_slash/bg/{m}.png', 'metal')]
def swordx(m):  # walk usa universal, slash usa attack_slash
    return [('sw', m)]
def bow(kind, v):
    b = f'weapon/ranged/bow/{kind}'
    return [W(-1, f'{b}/universal/background/shoot/{v}.png', 'wood'), W(140, f'{b}/universal/foreground/shoot/{v}.png', 'wood'),
            W(-1, f'{b}/walk/background/{v}.png', 'wood'), W(141, f'{b}/walk/foreground/{v}.png', 'wood')]
def make_look(rnd, cls, tier, sx=None):
    sx = sx or ('female' if cls in ('maga',) and rnd.random() < .7 else 'male' if rnd.random() < .6 else 'female'); th = 'thin' if sx == 'female' else 'male'
    skin, hair, hs = rnd.choice(SKIN), rnd.choice(HAIR), rnd.choice(HSTYLE)
    c1, c2 = rnd.choice(CLOTH), rnd.choice(CLOTH)
    metal = ['iron', 'iron', 'steel', 'steel', 'gold'][tier]
    ly = [W(10, f'body/bodies/{sx}/{{a}}.png', 'body', skin), W(11, f'head/heads/human/{sx}/{{a}}.png', 'body', skin)]
    atk = 'slash'
    if cls != 'maga': ly.append(W(110, f'hair/{hs}/adult/{{a}}.png', 'hair', hair))
    else: ly.append(W(110, f'hair/{rnd.choice(["long","long_tied","bob","pixie"])}/adult/{{a}}.png', 'hair', hair))
    shirt = rnd.choice(['longsleeve/longsleeve', 'longsleeve/longsleeve2', 'longsleeve/scoop', 'longsleeve/longsleeve2_vneck'])
    ly.append(W(35, f'torso/clothes/{shirt}/{sx}/{{a}}.png', 'cloth', c1))
    ly.append(W(20, f'legs/pants/{th}/{{a}}.png', 'cloth', c2))
    boots = rnd.choice(['boots/basic', 'boots/fold', 'boots/revised', 'boots/rimmed', 'shoes/basic', 'shoes/sara'])
    ly.append(W(25, f'feet/{boots}/{th}/{{a}}.png', 'cloth', rnd.choice(['brown', 'leather', 'walnut', 'black'])))
    if cls == 'guerreiro':
        if tier >= 1: ly.append(W(60, f'torso/armour/leather/{sx}/{{a}}.png', 'cloth', rnd.choice(['brown', 'leather', 'walnut'])))
        if tier >= 3: ly.append(W(61, f'torso/armour/plate/{sx}/{{a}}.png', 'metal', metal))
        elif tier == 2: ly.append(W(61, f'torso/armour/legion/{sx}/{{a}}.png', 'metal', metal))
        if tier >= 2: ly.append(W(75, f'shoulders/pauldrons/{th}/{{a}}.png', 'metal', metal))
        if tier >= 3: ly.append(W(30, f'legs/armour/plate/{th}/{{a}}.png', 'metal', metal))
        if tier >= 1: ly.append(W(120, f'hat/helmet/{["nasal","kettle","norman","barbuta","greathelm"][tier] if tier>1 else "mail"}/{sx if tier>=3 else "adult"}/{{a}}.png', 'metal', metal))
        if tier >= 2: ly.append(W(130, 'shield/heater/original/wood/fg/{a}.png'))
        if tier >= 4: ly.append(W(5, 'cape/solid/bg/{a}.png', 'cloth', c1)); ly.append(W(80, 'cape/solid/fg/{a}.png', 'cloth', c1))
        ly += swordx_layers(metal)
    elif cls == 'clerigo':
        if tier >= 1: ly.append(W(60, f'torso/armour/leather/{sx}/{{a}}.png', 'cloth', 'white'))
        if tier >= 3: ly.append(W(61, f'torso/armour/legion/{sx}/{{a}}.png', 'metal', metal))
        if tier >= 2: ly.append(W(75, f'shoulders/epaulets/{th}/{{a}}.png', 'metal', metal))
        if tier >= 2: ly.append(W(120, f'hat/helmet/{["mail","mail","spangenhelm","norman","barbuta"][tier]}/{sx if tier==4 else "adult"}/{{a}}.png', 'metal', metal))
        if tier >= 1: ly.append(W(130, 'shield/heater/original/wood/fg/{a}.png'))
        if tier >= 3: ly.append(W(5, 'cape/solid/bg/{a}.png', 'cloth', 'white')); ly.append(W(80, 'cape/solid/fg/{a}.png', 'cloth', 'white'))
        ly += [W(150, 'weapon/blunt/mace/attack_slash/mace.png'), W(140, 'weapon/blunt/mace/walk/mace.png')]
    elif cls == 'arqueiro':
        atk = 'shoot'
        if tier >= 1: ly.append(W(60, f'torso/armour/leather/{sx}/{{a}}.png', 'cloth', rnd.choice(['forest', 'brown', 'green'])))
        if tier >= 3: ly.append(W(75, f'shoulders/epaulets/{th}/{{a}}.png', 'metal', metal))
        hood = ['hat/cloth/bandana', 'hat/cloth/leather_cap', 'hat/cloth/hood', 'hat/cloth/hood', 'hat/cloth/hood'][tier]
        ly.append(W(120, f'{hood}/{"male" if "hood"==hood.split("/")[-1] and False else "adult"}/{{a}}.png', 'cloth', rnd.choice(['forest', 'green', 'brown'])))
        if tier >= 3: ly.append(W(5, 'cape/solid/bg/{a}.png', 'cloth', 'forest')); ly.append(W(80, 'cape/solid/fg/{a}.png', 'cloth', 'forest'))
        ly += bow(['normal', 'normal', 'recurve', 'recurve', 'great'][tier], ['normal', 'normal', 'dark', 'dark', 'dark'][tier])
    elif cls == 'maga':
        atk = 'spellcast'
        if tier >= 3: ly.append(W(80, 'cape/solid/fg/{a}.png', 'cloth', c1)); ly.append(W(5, 'cape/solid/bg/{a}.png', 'cloth', c1))
        hat = ['hat/magic/wizard/base', 'hat/magic/wizard/base', 'hat/magic/celestial', 'hat/magic/celestial_moon', 'hat/magic/celestial_moon'][tier] if tier >= 1 else None
        if hat: ly.append(W(120, f'{hat}/adult/{{a}}.png', 'cloth', rnd.choice(['purple', 'navy', 'blue', 'maroon'])))
        ly += [W(140, 'weapon/magic/gnarled/universal/foreground/{a}/dark.png'), W(9, 'weapon/magic/gnarled/universal/background/{a}/dark.png')]
    elif cls == 'barbaro':
        ly = [l for l in ly if not (35 == l[0] or l[0] == 20)]
        ly.append(W(20, f'legs/pants/{th}/{{a}}.png', 'cloth', 'leather'))
        if tier >= 1: ly.append(W(60, f'torso/armour/leather/{sx}/{{a}}.png', 'cloth', rnd.choice(['brown', 'leather', 'walnut'])))
        ly.append(W(120, f'hat/helmet/{["barbarian","barbarian_nasal","barbarian_viking","horned","horned"][tier]}/adult/{{a}}.png', 'metal', metal))
        if tier >= 2: ly.append(W(75, f'shoulders/pauldrons/{th}/{{a}}.png', 'metal', metal))
        if tier >= 3: ly.append(W(5, 'cape/tattered/bg/{a}.png', 'cloth', 'brown')); ly.append(W(80, 'cape/tattered/fg/{a}.png', 'cloth', 'brown'))
        ly += [W(150, 'weapon/blunt/mace/attack_slash/mace.png'), W(140, 'weapon/blunt/mace/walk/mace.png')]
    elif cls == 'paladino':
        ly.append(W(60, f'torso/armour/plate/{sx}/{{a}}.png', 'metal', metal)); ly.append(W(75, f'shoulders/pauldrons/{th}/{{a}}.png', 'metal', metal))
        ly.append(W(30, f'legs/armour/plate/{th}/{{a}}.png', 'metal', metal))
        ly.append(W(120, f'hat/helmet/{["kettle","nasal","norman","greathelm","barbuta"][tier]}/{sx if tier>=3 else "adult"}/{{a}}.png', 'metal', metal))
        ly.append(W(130, 'shield/heater/original/wood/fg/{a}.png'))
        ly.append(W(5, 'cape/solid/bg/{a}.png', 'cloth', c1)); ly.append(W(80, 'cape/solid/fg/{a}.png', 'cloth', c1))
        ly += swordx_layers(metal)
    elif cls == 'ladino':
        if tier >= 1: ly.append(W(60, f'torso/armour/leather/{sx}/{{a}}.png', 'cloth', 'black'))
        ly.append(W(120, 'hat/cloth/hood/adult/{a}.png', 'cloth', rnd.choice(['black', 'charcoal', 'maroon'])))
        if tier >= 3: ly.append(W(75, f'shoulders/epaulets/{th}/{{a}}.png', 'metal', metal))
        ly.append(W(5, 'cape/tattered/bg/{a}.png', 'cloth', 'charcoal')); ly.append(W(80, 'cape/tattered/fg/{a}.png', 'cloth', 'charcoal'))
        ly += swordx_layers(metal if tier else 'iron')
    elif cls == 'druida':
        atk = 'spellcast'
        if tier >= 1: ly.append(W(60, f'torso/armour/leather/{sx}/{{a}}.png', 'cloth', rnd.choice(['forest', 'green', 'teal'])))
        if tier >= 3: ly.append(W(75, f'shoulders/epaulets/{th}/{{a}}.png', 'metal', 'bronze'))
        if tier >= 2: ly.append(W(120, 'hat/cloth/hood/adult/{a}.png', 'cloth', rnd.choice(['forest', 'green', 'tan'])))
        if tier >= 3: ly.append(W(80, 'cape/solid/fg/{a}.png', 'cloth', 'forest')); ly.append(W(5, 'cape/solid/bg/{a}.png', 'cloth', 'forest'))
        ly += [W(140, 'weapon/magic/gnarled/universal/foreground/{a}/dark.png'), W(9, 'weapon/magic/gnarled/universal/background/{a}/dark.png')]
    elif cls == 'monge':
        ly = [l for l in ly if l[0] != 35]
        ly.append(W(35, f'torso/clothes/longsleeve/longsleeve2/{sx}/{{a}}.png', 'cloth', rnd.choice(['orange', 'maroon', 'tan', 'yellow'])))
        ly.append(W(120, 'hat/cloth/bandana/adult/{a}.png', 'cloth', rnd.choice(['red', 'white', 'black'])))
        if tier >= 2: ly.append(W(75, f'shoulders/epaulets/{th}/{{a}}.png', 'metal', metal))
        if tier >= 3: ly.append(W(60, f'torso/armour/leather/{sx}/{{a}}.png', 'cloth', 'tan'))
        if tier >= 4: ly.append(W(80, 'cape/solid/fg/{a}.png', 'cloth', 'orange')); ly.append(W(5, 'cape/solid/bg/{a}.png', 'cloth', 'orange'))
    elif cls == 'cacador':
        atk = 'shoot'
        ly.append(W(60, f'torso/armour/leather/{sx}/{{a}}.png', 'cloth', rnd.choice(['brown', 'walnut', 'tan'])))
        ly.append(W(120, 'hat/pirate/tricorne/adult/{a}.png', 'cloth', rnd.choice(['brown', 'walnut', 'forest']))) if tier >= 2 else ly.append(W(120, 'hat/cloth/leather_cap/adult/{a}.png', 'cloth', 'brown'))
        if tier >= 3: ly.append(W(75, f'shoulders/epaulets/{th}/{{a}}.png', 'metal', metal))
        ly.append(W(5, 'cape/tattered/bg/{a}.png', 'cloth', 'forest')); ly.append(W(80, 'cape/tattered/fg/{a}.png', 'cloth', 'forest'))
        ly += bow(['normal', 'recurve', 'recurve', 'great', 'great'][tier], ['dark'] * 5 if False else 'dark')
    elif cls == 'bardo':
        if sx == 'male': ly.append(W(36, 'torso/clothes/vest/male/{a}.png', 'cloth', rnd.choice(['purple', 'maroon', 'teal', 'orange'])))
        ly.append(W(120, 'hat/pirate/cavalier/adult/{a}.png', 'cloth', rnd.choice(['red', 'purple', 'teal', 'navy'])))
        if tier >= 2: ly.append(W(80, 'cape/solid/fg/{a}.png', 'cloth', c1)); ly.append(W(5, 'cape/solid/bg/{a}.png', 'cloth', c1))
        ly += swordx_layers('iron' if tier < 2 else 'steel' if tier < 4 else 'gold')
    elif cls == 'bruxo':
        atk = 'spellcast'
        ly = [l for l in ly if l[0] != 35]
        ly.append(W(35, f'torso/clothes/longsleeve/longsleeve/{sx}/{{a}}.png', 'cloth', rnd.choice(['black', 'charcoal', 'maroon'])))
        ly.append(W(120, 'hat/cloth/hood/adult/{a}.png', 'cloth', rnd.choice(['black', 'purple', 'charcoal'])))
        ly.append(W(80, 'cape/tattered/fg/{a}.png', 'cloth', 'black')); ly.append(W(5, 'cape/tattered/bg/{a}.png', 'cloth', 'black'))
        if tier >= 3: ly.append(W(75, f'shoulders/epaulets/{th}/{{a}}.png', 'metal', 'iron'))
        ly += stf()
    elif cls == 'cavaleiro':
        metal = ['steel', 'steel', 'steel', 'gold', 'gold'][tier]
        ly.append(W(60, f'torso/armour/plate/{sx}/{{a}}.png', 'metal', metal)); ly.append(W(75, f'shoulders/pauldrons/{th}/{{a}}.png', 'metal', metal))
        ly.append(W(30, f'legs/armour/plate/{th}/{{a}}.png', 'metal', metal))
        ly.append(W(120, f'hat/helmet/{["bascinet","armet","armet","greathelm","maximus"][tier]}/{sx if tier>=3 else "adult"}/{{a}}.png', 'metal', metal))
        ly.append(W(130, 'shield/heater/original/wood/fg/{a}.png'))
        if tier >= 2: ly.append(W(150, 'hat/accessory/plumage/adult/{a}.png', 'cloth', rnd.choice(['red', 'blue', 'white'])))
        ly.append(W(5, 'cape/solid/bg/{a}.png', 'cloth', 'maroon')); ly.append(W(80, 'cape/solid/fg/{a}.png', 'cloth', 'maroon'))
        ly += swordx_layers(metal)
    elif cls == 'xama':
        atk = 'spellcast'
        ly.append(W(60, f'torso/armour/leather/{sx}/{{a}}.png', 'cloth', rnd.choice(['tan', 'brown', 'orange'])))
        ly.append(W(120, 'hat/accessory/horns_short/adult/{a}.png', 'body', 'bone')) if tier >= 1 else None
        if tier >= 2: ly.append(W(75, f'shoulders/epaulets/{th}/{{a}}.png', 'metal', 'bronze'))
        ly.append(W(80, 'cape/tattered/fg/{a}.png', 'cloth', 'tan')); ly.append(W(5, 'cape/tattered/bg/{a}.png', 'cloth', 'tan'))
        ly += stf()
    return ly, atk
def swordx_layers(m):
    return [W(140, f'weapon/sword/arming/universal/fg/{{a}}/{m}.png', 'metal'), W(9, f'weapon/sword/arming/universal/bg/{{a}}/{m}.png', 'metal')]
def sword_attack(layers):  # swap walk-universal for 128 slash layers on 'slash'
    return layers
MON = {
 'esqueleto': ([W(10, 'body/bodies/skeleton/{a}.png'), W(11, 'head/heads/skeleton/adult/{a}.png'), W(120, 'hat/helmet/kettle/adult/{a}.png', 'metal', 'iron')] + swordx_layers('iron'), 'slash'),
 'zumbi': ([W(10, 'body/bodies/zombie/{a}.png'), W(11, 'head/heads/zombie/adult/{a}.png'), W(35, 'torso/clothes/longsleeve/longsleeve/male/{a}.png', 'cloth', 'brown'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'charcoal')], 'slash'),
 'orc': ([W(10, 'body/bodies/male/{a}.png', 'body', 'green'), W(11, 'head/heads/orc/male/{a}.png', 'body', 'green'), W(60, 'torso/armour/leather/male/{a}.png', 'cloth', 'brown'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'leather'), W(120, 'hat/helmet/horned/adult/{a}.png', 'metal', 'iron'), W(150, 'weapon/blunt/mace/attack_slash/mace.png'), W(140, 'weapon/blunt/mace/walk/mace.png')], 'slash'),
 'goblin': ([W(10, 'body/bodies/male/{a}.png', 'body', 'pale_green'), W(11, 'head/heads/goblin/adult/{a}.png', 'body', 'pale_green'), W(35, 'torso/clothes/longsleeve/longsleeve/male/{a}.png', 'cloth', 'maroon'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'brown'), W(120, 'hat/cloth/bandana/adult/{a}.png', 'cloth', 'red')] + swordx_layers('bronze'), 'slash'),
 'troll': ([W(10, 'body/bodies/male/{a}.png', 'body', 'taupe'), W(11, 'head/heads/troll/adult/{a}.png', 'body', 'taupe'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'walnut'), W(150, 'weapon/blunt/mace/attack_slash/mace.png'), W(140, 'weapon/blunt/mace/walk/mace.png')], 'slash'),
 'lobo': ([W(10, 'body/bodies/male/{a}.png', 'body', 'fur_grey'), W(11, 'head/heads/wolf/male/{a}.png', 'body', 'fur_grey')], 'slash'),
 'minotauro': ([W(10, 'body/bodies/male/{a}.png', 'body', 'fur_brown'), W(11, 'head/heads/boarman/adult/{a}.png', 'body', 'fur_brown'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'black')] + [W(150, 'weapon/blunt/mace/attack_slash/mace.png'), W(140, 'weapon/blunt/mace/walk/mace.png')], 'slash'),
}
def fix_slash(layers, anim):  # na anim 'slash' as camadas walk-only de espada saem; no 'walk' as de slash saem
    return layers
def bow_m(v='normal'): return bow('normal', v)
MON.update({
 'esqueleto_arq': ([W(10, 'body/bodies/skeleton/{a}.png'), W(11, 'head/heads/skeleton/adult/{a}.png'), W(120, 'hat/cloth/hood/adult/{a}.png', 'cloth', 'charcoal')] + bow_m('dark'), 'shoot'),
 'esqueleto_chefe': ([W(10, 'body/bodies/skeleton/{a}.png'), W(11, 'head/heads/skeleton/adult/{a}.png'), W(60, 'torso/armour/plate/male/{a}.png', 'metal', 'gold'), W(75, 'shoulders/pauldrons/male/{a}.png', 'metal', 'gold'), W(120, 'hat/helmet/horned/adult/{a}.png', 'metal', 'gold'), W(130, 'shield/heater/original/wood/fg/{a}.png'), W(5, 'cape/solid/bg/{a}.png', 'cloth', 'maroon'), W(80, 'cape/solid/fg/{a}.png', 'cloth', 'maroon')] + swordx_layers('gold'), 'slash'),
 'goblin_arq': ([W(10, 'body/bodies/male/{a}.png', 'body', 'pale_green'), W(11, 'head/heads/goblin/adult/{a}.png', 'body', 'pale_green'), W(35, 'torso/clothes/longsleeve/longsleeve/male/{a}.png', 'cloth', 'brown'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'leather'), W(120, 'hat/cloth/leather_cap/adult/{a}.png', 'cloth', 'brown')] + bow_m('normal'), 'shoot'),
 'orc_chefe': ([W(10, 'body/bodies/male/{a}.png', 'body', 'dark_green'), W(11, 'head/heads/orc/male/{a}.png', 'body', 'dark_green'), W(60, 'torso/armour/plate/male/{a}.png', 'metal', 'iron'), W(75, 'shoulders/pauldrons/male/{a}.png', 'metal', 'iron'), W(30, 'legs/armour/plate/male/{a}.png', 'metal', 'iron'), W(120, 'hat/helmet/barbarian_viking/adult/{a}.png', 'metal', 'iron'), W(150, 'weapon/blunt/mace/attack_slash/mace.png'), W(140, 'weapon/blunt/mace/walk/mace.png')], 'slash'),
 'orc_arq': ([W(10, 'body/bodies/male/{a}.png', 'body', 'green'), W(11, 'head/heads/orc/male/{a}.png', 'body', 'green'), W(60, 'torso/armour/leather/male/{a}.png', 'cloth', 'maroon'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'black')] + bow('recurve', 'dark'), 'shoot'),
 'lagarto': ([W(10, 'body/bodies/male/{a}.png', 'body', 'dark_green'), W(11, 'head/heads/lizard/male/{a}.png', 'body', 'dark_green'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'teal')] + swordx_layers('bronze'), 'slash'),
 'lobo_negro': ([W(10, 'body/bodies/male/{a}.png', 'body', 'fur_black'), W(11, 'head/heads/wolf/male/{a}.png', 'body', 'fur_black')], 'slash'),
 'bandido': ([W(10, 'body/bodies/male/{a}.png', 'body', 'light'), W(11, 'head/heads/human/male/{a}.png', 'body', 'light'), W(35, 'torso/clothes/longsleeve/longsleeve2/male/{a}.png', 'cloth', 'maroon'), W(60, 'torso/armour/leather/male/{a}.png', 'cloth', 'brown'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'charcoal'), W(25, 'feet/boots/basic/male/{a}.png', 'cloth', 'leather'), W(120, 'hat/cloth/bandana/adult/{a}.png', 'cloth', 'red')] + swordx_layers('iron'), 'slash'),
 'bandido_arq': ([W(10, 'body/bodies/male/{a}.png', 'body', 'amber'), W(11, 'head/heads/human/male/{a}.png', 'body', 'amber'), W(35, 'torso/clothes/longsleeve/longsleeve/male/{a}.png', 'cloth', 'forest'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'brown'), W(25, 'feet/boots/fold/male/{a}.png', 'cloth', 'leather'), W(120, 'hat/cloth/hood/adult/{a}.png', 'cloth', 'forest')] + bow('normal', 'normal'), 'shoot'),
 'cultista': ([W(10, 'body/bodies/male/{a}.png', 'body', 'taupe'), W(11, 'head/heads/human/male/{a}.png', 'body', 'taupe'), W(35, 'torso/clothes/longsleeve/longsleeve/male/{a}.png', 'cloth', 'black'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'black'), W(120, 'hat/magic/wizard/base/adult/{a}.png', 'cloth', 'maroon'), W(80, 'cape/solid/fg/{a}.png', 'cloth', 'maroon'), W(5, 'cape/solid/bg/{a}.png', 'cloth', 'maroon'), W(140, 'weapon/magic/gnarled/universal/foreground/{a}/dark.png'), W(9, 'weapon/magic/gnarled/universal/background/{a}/dark.png')], 'spellcast'),
 'troll_verde': ([W(10, 'body/bodies/male/{a}.png', 'body', 'pale_green'), W(11, 'head/heads/troll/adult/{a}.png', 'body', 'pale_green'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'forest'), W(150, 'weapon/blunt/mace/attack_slash/mace.png'), W(140, 'weapon/blunt/mace/walk/mace.png')], 'slash'),
 'zumbi_armado': ([W(10, 'body/bodies/zombie/{a}.png'), W(11, 'head/heads/zombie/adult/{a}.png'), W(60, 'torso/armour/leather/male/{a}.png', 'cloth', 'charcoal'), W(120, 'hat/helmet/kettle/adult/{a}.png', 'metal', 'iron')] + swordx_layers('iron'), 'slash'),
})

def stf(): return [W(140, 'weapon/magic/gnarled/universal/foreground/{a}/dark.png'), W(9, 'weapon/magic/gnarled/universal/background/{a}/dark.png')]
MACE = [W(150, 'weapon/blunt/mace/attack_slash/mace.png'), W(140, 'weapon/blunt/mace/walk/mace.png')]
NEWMON = {
 'lobo_branco': ([W(10, 'body/bodies/male/{a}.png', 'body', 'fur_white'), W(11, 'head/heads/wolf/male/{a}.png', 'body', 'fur_white')], 'slash'),
 'troll_gelo': ([W(10, 'body/bodies/male/{a}.png', 'body', 'blue'), W(11, 'head/heads/troll/adult/{a}.png', 'body', 'blue'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'slate'), W(120, 'hat/helmet/barbarian_viking/adult/{a}.png', 'metal', 'silver')] + MACE, 'slash'),
 'zumbi_gelo': ([W(10, 'body/bodies/zombie/{a}.png', 'body', 'blue'), W(11, 'head/heads/zombie/adult/{a}.png', 'body', 'blue'), W(35, 'torso/clothes/longsleeve/longsleeve/male/{a}.png', 'cloth', 'sky'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'bluegray')], 'slash'),
 'esqueleto_mago': ([W(10, 'body/bodies/skeleton/{a}.png'), W(11, 'head/heads/skeleton/adult/{a}.png'), W(120, 'hat/magic/wizard/base/adult/{a}.png', 'cloth', 'black'), W(80, 'cape/solid/fg/{a}.png', 'cloth', 'purple'), W(5, 'cape/solid/bg/{a}.png', 'cloth', 'purple')] + stf(), 'spellcast'),
 'orc_xama': ([W(10, 'body/bodies/male/{a}.png', 'body', 'green'), W(11, 'head/heads/orc/male/{a}.png', 'body', 'green'), W(60, 'torso/armour/leather/male/{a}.png', 'cloth', 'purple'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'charcoal'), W(120, 'hat/cloth/hood/adult/{a}.png', 'cloth', 'purple')] + stf(), 'spellcast'),
 'goblin_xama': ([W(10, 'body/bodies/male/{a}.png', 'body', 'pale_green'), W(11, 'head/heads/goblin/adult/{a}.png', 'body', 'pale_green'), W(35, 'torso/clothes/longsleeve/longsleeve/male/{a}.png', 'cloth', 'teal'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'brown'), W(120, 'hat/magic/wizard/base/adult/{a}.png', 'cloth', 'teal')] + stf(), 'spellcast'),
 'ogro': ([W(10, 'body/bodies/male/{a}.png', 'body', 'olive'), W(11, 'head/heads/troll/adult/{a}.png', 'body', 'olive'), W(60, 'torso/armour/leather/male/{a}.png', 'cloth', 'walnut'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'leather')] + MACE, 'slash'),
 'lagarto_chefe': ([W(10, 'body/bodies/male/{a}.png', 'body', 'bright_green'), W(11, 'head/heads/lizard/male/{a}.png', 'body', 'bright_green'), W(60, 'torso/armour/plate/male/{a}.png', 'metal', 'gold'), W(75, 'shoulders/pauldrons/male/{a}.png', 'metal', 'gold'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'red'), W(80, 'cape/solid/fg/{a}.png', 'cloth', 'red'), W(5, 'cape/solid/bg/{a}.png', 'cloth', 'red')] + swordx_layers('gold'), 'slash'),
 'cavaleiro_negro': ([W(10, 'body/bodies/zombie/{a}.png'), W(11, 'head/heads/zombie/adult/{a}.png'), W(60, 'torso/armour/plate/male/{a}.png', 'metal', 'steel'), W(75, 'shoulders/pauldrons/male/{a}.png', 'metal', 'steel'), W(30, 'legs/armour/plate/male/{a}.png', 'metal', 'steel'), W(120, 'hat/helmet/greathelm/adult/{a}.png', 'metal', 'steel'), W(130, 'shield/heater/original/wood/fg/{a}.png'), W(80, 'cape/solid/fg/{a}.png', 'cloth', 'black'), W(5, 'cape/solid/bg/{a}.png', 'cloth', 'black')] + swordx_layers('iron'), 'slash'),
 'minotauro_chefe': ([W(10, 'body/bodies/male/{a}.png', 'body', 'fur_black'), W(11, 'head/heads/boarman/adult/{a}.png', 'body', 'fur_black'), W(60, 'torso/armour/plate/male/{a}.png', 'metal', 'gold'), W(75, 'shoulders/pauldrons/male/{a}.png', 'metal', 'gold'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'maroon'), W(80, 'cape/tattered/fg/{a}.png', 'cloth', 'maroon'), W(5, 'cape/tattered/bg/{a}.png', 'cloth', 'maroon')] + MACE, 'slash'),
 'lobisomem': ([W(10, 'body/bodies/male/{a}.png', 'body', 'fur_brown'), W(11, 'head/heads/wolf/male/{a}.png', 'body', 'fur_brown'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'charcoal'), W(60, 'torso/armour/leather/male/{a}.png', 'cloth', 'walnut')] + MACE, 'slash'),
 'assassino': ([W(10, 'body/bodies/male/{a}.png', 'body', 'taupe'), W(11, 'head/heads/human/male/{a}.png', 'body', 'taupe'), W(60, 'torso/armour/leather/male/{a}.png', 'cloth', 'black'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'black'), W(25, 'feet/boots/basic/male/{a}.png', 'cloth', 'black'), W(120, 'hat/cloth/hood/adult/{a}.png', 'cloth', 'black'), W(80, 'cape/tattered/fg/{a}.png', 'cloth', 'charcoal'), W(5, 'cape/tattered/bg/{a}.png', 'cloth', 'charcoal')] + swordx_layers('steel'), 'slash'),
}
NEWCLS = ['druida', 'monge']
CLS5 = ['cacador', 'bardo', 'bruxo', 'cavaleiro', 'xama']
ALLCLS = ['guerreiro', 'clerigo', 'arqueiro', 'maga', 'ladino', 'barbaro', 'paladino'] + NEWCLS
VARMON = {
 'bruxa': ([W(10, 'body/bodies/female/{a}.png', 'body', 'olive'), W(11, 'head/heads/human/female/{a}.png', 'body', 'olive'), W(110, 'hair/long/adult/{a}.png', 'hair', 'gray'), W(35, 'torso/clothes/longsleeve/longsleeve/female/{a}.png', 'cloth', 'purple'), W(20, 'legs/pants/thin/{a}.png', 'cloth', 'black'), W(120, 'hat/magic/wizard/base/adult/{a}.png', 'cloth', 'purple'), W(80, 'cape/solid/fg/{a}.png', 'cloth', 'black'), W(5, 'cape/solid/bg/{a}.png', 'cloth', 'black')] + stf(), 'spellcast'),
 'necromante': ([W(10, 'body/bodies/male/{a}.png', 'body', 'taupe'), W(11, 'head/heads/skeleton/adult/{a}.png'), W(35, 'torso/clothes/longsleeve/longsleeve/male/{a}.png', 'cloth', 'black'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'black'), W(120, 'hat/cloth/hood/adult/{a}.png', 'cloth', 'black'), W(80, 'cape/tattered/fg/{a}.png', 'cloth', 'charcoal'), W(5, 'cape/tattered/bg/{a}.png', 'cloth', 'charcoal')] + stf(), 'spellcast'),
 'goblin_chefe': ([W(10, 'body/bodies/male/{a}.png', 'body', 'green'), W(11, 'head/heads/goblin/adult/{a}.png', 'body', 'green'), W(60, 'torso/armour/leather/male/{a}.png', 'cloth', 'maroon'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'leather'), W(120, 'hat/helmet/horned/adult/{a}.png', 'metal', 'iron')] + swordx_layers('iron'), 'slash'),
 'orc_berserker': ([W(10, 'body/bodies/male/{a}.png', 'body', 'bright_green'), W(11, 'head/heads/orc/male/{a}.png', 'body', 'bright_green'), W(20, 'legs/pants/male/{a}.png', 'cloth', 'maroon'), W(75, 'shoulders/pauldrons/male/{a}.png', 'metal', 'iron')] + MACE, 'slash'),
 'esqueleto_guerreiro': ([W(10, 'body/bodies/skeleton/{a}.png'), W(11, 'head/heads/skeleton/adult/{a}.png'), W(61, 'torso/armour/legion/male/{a}.png', 'metal', 'iron'), W(120, 'hat/helmet/spangenhelm/adult/{a}.png', 'metal', 'iron'), W(130, 'shield/heater/original/wood/fg/{a}.png')] + swordx_layers('iron'), 'slash'),
}
def vill(i, rnd):
    sx = 'female' if i % 2 else 'male'; th = 'thin' if sx == 'female' else 'male'
    sk, ha = rnd.choice(SKIN), rnd.choice(HAIR)
    ly = [W(10, f'body/bodies/{sx}/{{a}}.png', 'body', sk), W(11, f'head/heads/human/{sx}/{{a}}.png', 'body', sk),
          W(110, f'hair/{rnd.choice(HSTYLE)}/adult/{{a}}.png', 'hair', ha),
          W(35, f'torso/clothes/{rnd.choice(["longsleeve/longsleeve","longsleeve/longsleeve2","longsleeve/scoop"])}/{sx}/{{a}}.png', 'cloth', rnd.choice(CLOTH)),
          W(20, f'legs/pants/{th}/{{a}}.png', 'cloth', rnd.choice(['brown', 'tan', 'charcoal', 'navy'])),
          W(25, f'feet/shoes/basic/{th}/{{a}}.png', 'cloth', 'brown')]
    if i % 5 == 0: ly.append(W(120, 'hat/cloth/bandana/adult/{a}.png', 'cloth', 'tan'))
    return ly
def main():
    os.makedirs(OUT, exist_ok=True); meta = {'heroes': {}, 'mons': {}}
    rnd = random.Random(7)
    def run(name, layers, atk):
        # espada: caminhar usa /walk/ ; atacar usa attack_slash. Filtramos por animacao via load() None quando ausente.
        sheet = bake(layers, atk); sheet.save(f'{OUT}/{name}.png', optimize=True)
        return atk
    MODE = os.environ.get('ONLY'); ONLY = MODE in ('new', 'var', 'cls5')
    meta = json.load(open(f'{OUT}/meta.json')) if ONLY and os.path.exists(f'{OUT}/meta.json') else meta
    if MODE == 'cls5':
        rv = random.Random(555)
        for cls in CLS5:
            for tier in range(5):
                for v in range(6):
                    ly, atk = make_look(rv, cls, tier)
                    run(f'h_{cls}_{tier}_{v}', ly, atk)
            meta['heroes'][cls] = {'atk': atk, 'n': 6}
    elif MODE == 'var':
        rv = random.Random(900)
        for cls in ALLCLS:
            for tier in range(5):
                for v in range(3, 6):
                    ly, atk = make_look(rv, cls, tier)
                    run(f'h_{cls}_{tier}_{v}', ly, atk)
            meta['heroes'][cls] = {'atk': atk, 'n': 6}
        for k, (ly, atk) in VARMON.items(): run(f'm_{k}', ly, atk)
        for i in range(16, 22): run(f'v_{i}', vill(i, random.Random(100 + i)), 'slash')
    else:
      for cls in (NEWCLS if ONLY else ALLCLS):
        for tier in range(5):
            for v in range(3):
                ly, atk = make_look(rnd, cls, tier)
                run(f'h_{cls}_{tier}_{v}', ly, atk)
        meta['heroes'][cls] = {'atk': atk, 'n': 3}
      for k, (ly, atk) in ({} if MODE == 'cls5' else NEWMON if ONLY else {**MON, **NEWMON}).items():
        run(f'm_{k}', ly, atk)
      for i in (range(10, 16) if MODE == 'new' else [] if MODE == 'cls5' else range(16)):
        run(f'v_{i}', vill(i, random.Random(100 + i) if i >= 10 else rnd), 'slash')
    json.dump(meta, open(f'{OUT}/meta.json', 'w'))
    # creditos
    rows = {r['filename']: r for r in csv.DictReader(open(f'{ROOT}/CREDITS.csv', encoding='utf-8'))}
    auth, lic, miss = {}, set(), 0
    for rel in sorted(USED):
        r = rows.get(rel)
        if not r: miss += 1; continue
        for a in r['authors'].split(','):
            a = a.strip()
            if a: auth.setdefault(a, set()).add(r['urls'].split(',')[0].strip())
        for l in r['licenses'].split(','): lic.add(l.strip())
    cj = f'{OUT}/credits.json'
    if ONLY and os.path.exists(cj):
        old = json.load(open(cj)); auth_all = set(old['authors']) | set(auth); lic |= set(old['licenses']); nfiles = old['files'] + len(USED)
    else: auth_all = set(auth); nfiles = len(USED)
    json.dump({'authors': sorted(auth_all), 'licenses': sorted(lic), 'files': nfiles, 'nomatch': miss}, open(cj, 'w'), ensure_ascii=False)
    print('files used', len(USED), 'no credit row', miss, 'authors', len(auth), lic)
main()

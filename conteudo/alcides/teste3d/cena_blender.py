"""Alcides e a galinha em Blender (Cycles). Uso: python cena_blender.py pasta [quadros ex: 0,60,200]
A pasta precisa de tempos.json; os quadros saem em pasta/q. Quadros ja prontos sao pulados."""
import bpy, bmesh, sys, json, math, random, os
from mathutils import Vector, Matrix, noise
D = sys.argv[1]; T = json.load(open(f'{D}/tempos.json')); FPS = 12
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; col = sc.collection

def P(x, y, z): return Vector((x, -z, y))          # x, altura, para a camera
def S3(s): return (s[0], s[2], s[1])
def lin(h): return tuple(((c/255)/12.92 if c/255 <= .04045 else (((c/255)+.055)/1.055)**2.4) for c in bytes.fromhex(h[1:])) + (1,)

MATS = {}
def mat(cor, rough=.6, metal=0, sss=0, bump=0, escala=40, emis=0, var=0, coat=0, sheen=0):
    k = (cor, rough, metal, sss, bump, escala, emis, var, coat, sheen)
    if k in MATS: return MATS[k]
    m = bpy.data.materials.new('m%d' % len(MATS)); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    def put(n, v):
        if n in b.inputs: b.inputs[n].default_value = v
    c = lin(cor); put('Base Color', c); put('Roughness', rough); put('Metallic', metal)
    if sss: put('Subsurface Weight', sss); put('Subsurface Scale', .08); put('Subsurface Radius', (1, .45, .25))
    if emis: put('Emission Color', c); put('Emission Strength', emis)
    if coat: put('Coat Weight', coat)
    if sheen: put('Sheen Weight', sheen)
    if var or bump:
        co = nt.nodes.new('ShaderNodeNewGeometry')
        no = nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = escala; no.inputs['Detail'].default_value = 4
        nt.links.new(co.outputs['Position'], no.inputs['Vector'])
        if var:
            mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = .3; mr.inputs['From Max'].default_value = .7
            mr.inputs['To Min'].default_value = 1 - var; mr.inputs['To Max'].default_value = 1 + var
            mx = nt.nodes.new('ShaderNodeVectorMath'); mx.operation = 'SCALE'; mx.inputs[0].default_value = c[:3]
            nt.links.new(no.outputs['Fac'], mr.inputs['Value']); nt.links.new(mr.outputs['Result'], mx.inputs['Scale']); nt.links.new(mx.outputs[0], b.inputs['Base Color'])
        if bump:
            bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .03
            nt.links.new(no.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    MATS[k] = m; return m

def obj(nome, me, pai=None, loc=(0, 0, 0)):
    o = bpy.data.objects.new(nome, me); col.objects.link(o); o.parent = pai; o.location = P(*loc); return o
def grupo(nome, pai=None, loc=(0, 0, 0)): return obj(nome, None, pai, loc)
def liso(me):
    for p in me.polygons: p.use_smooth = True
def esf(r, m, pai=None, loc=(0, 0, 0), s=(1, 1, 1), seg=32):
    me = bpy.data.meshes.new('e'); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg//2+4, radius=r)
    bmesh.ops.scale(bm, vec=S3(s), verts=bm.verts); bm.to_mesh(me); bm.free(); liso(me); me.materials.append(m); return obj('e', me, pai, loc)
def calota(r, m, pai, loc, abertura):
    "meia casca (palpebra): abre para baixo/tras"
    me = bpy.data.meshes.new('c'); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=20, radius=r)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < r*abertura], context='VERTS'); bm.to_mesh(me); bm.free(); liso(me); me.materials.append(m)
    o = obj('c', me, pai, loc); mod = o.modifiers.new('s', 'SOLIDIFY'); mod.thickness = r*.07; return o
def caixa(w, h, d, m, pai=None, loc=(0, 0, 0), r=.04):
    me = bpy.data.meshes.new('b'); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(w, d, h), verts=bm.verts); bm.to_mesh(me); bm.free()
    me.materials.append(m); o = obj('b', me, pai, loc)
    if r: mod = o.modifiers.new('b', 'BEVEL'); mod.width = min(r, min(w, h, d)*.45); mod.segments = 4; liso(me)
    return o
def cil(r1, r2, h, m, pai=None, loc=(0, 0, 0), tampa=True):
    me = bpy.data.meshes.new('y'); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=tampa, segments=40, radius1=r2, radius2=r1, depth=h); bm.to_mesh(me); bm.free(); me.materials.append(m)
    o = obj('y', me, pai, loc); mod = o.modifiers.new('b', 'BEVEL'); mod.width = .012; mod.segments = 3; mod.limit_method = 'ANGLE'; liso(me); return o
def tubo(pts, raios, m, pai=None):
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1; cu.bevel_resolution = 8; cu.resolution_u = 14; cu.use_fill_caps = True
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
    if not isinstance(raios, (list, tuple)): raios = [raios]*len(pts)
    for bp, p, r in zip(sp.bezier_points, pts, raios): bp.co = P(*p); bp.radius = r; bp.handle_left_type = bp.handle_right_type = 'AUTO'
    cu.materials.append(m); o = obj('t', cu, pai); pontas = [esf(r, m, pai, p, seg=20) for p, r in ((pts[0], raios[0]), (pts[-1], raios[-1]))]
    return o, sp, pontas
def mexe(t, pts):
    _, sp, pontas = t
    for bp, p in zip(sp.bezier_points, pts): bp.co = P(*p); bp.handle_left_type = bp.handle_right_type = 'AUTO'
    pontas[0].location = P(*pts[0]); pontas[1].location = P(*pts[-1])
def funde(objs, voxel=.018, suave=6):
    "junta pecas numa malha organica unica"
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = objs[0]
    mod = o.modifiers.new('r', 'REMESH'); mod.mode = 'VOXEL'; mod.voxel_size = voxel; mod.use_smooth_shade = True
    s = o.modifiers.new('s', 'SMOOTH'); s.iterations = suave; s.factor = .6
    bpy.ops.object.modifier_apply(modifier='r'); bpy.ops.object.modifier_apply(modifier='s'); return o
def gira(o, x=0, y=0, z=0):   # x: inclina; y: vira (eixo vertical); z: tomba de lado
    o.rotation_euler = (x, -z, y)
def esc(o, sx, sy, sz): o.scale = (sx, sz, sy)

# ================= cozinha =================
piso_c = mat('#e6dfd0', .22, var=.06, escala=6); piso_e = mat('#2f3447', .22, var=.1, escala=6)
for x in range(-7, 8):
    for z in range(-4, 11): caixa(.985, .1, .985, piso_c if (x+z) & 1 else piso_e, loc=(x, -.05, z), r=.012)
caixa(18, 10, .2, mat('#2c7276', .8, bump=.15, escala=30), loc=(0, 5, -3.6), r=0)
azul = [mat(c, .12, coat=.5, var=.04, escala=3) for c in ('#93cdc4', '#86c3bb', '#a0d6cd', '#7fbab4')]
for i, y in enumerate([1.62+.44*k for k in range(5)]):
    for k in range(-11, 12): caixa(.585, .415, .06, random.choice(azul), loc=(k*.61+(i % 2)*.3, y, -3.46), r=.022)
armario = mat('#b35a34', .42, var=.12, escala=9); frente = mat('#c56c43', .38, var=.1, escala=9); latao = mat('#e8b552', .25, 1)
for k in range(-4, 5):
    x = k*1.4
    caixa(1.36, 1.25, .9, armario, loc=(x, .66, -3.0), r=.04); caixa(1.16, .98, .07, frente, loc=(x, .66, -2.53), r=.035); caixa(.9, .7, .05, armario, loc=(x, .66, -2.49), r=.025)
    esf(.055, latao, loc=(x+.4, .9, -2.44))
caixa(14, .13, 1.08, mat('#ece5d6', .18, var=.08, escala=14), loc=(0, 1.35, -2.97), r=.045)
for x, c, h in [(-2.9, '#d9443f', .44), (-2.35, '#f2b03e', .32), (2.55, '#3f7fc4', .52), (3.15, '#57a066', .36), (-1.8, '#e9e2d2', .24)]:
    cil(.2, .2, h, mat(c, .18, coat=.6), loc=(x, 1.42+h/2, -2.9)); cil(.215, .215, .08, mat('#6b4630', .5, var=.2, escala=20), loc=(x, 1.46+h, -2.9))
branco = mat('#efeade', .35)
caixa(2.55, 2.05, .12, branco, loc=(1.95, 4.65, -3.46), r=.04)
for n_, c_ in enumerate(['#3a2f6e', '#5b3f86', '#8d4f8a', '#c4607a', '#ea7a62', '#ff9a52', '#ffb95c', '#ffd27a']):
    caixa(2.25, .225, .02, mat(c_, 1, emis=1.15), loc=(1.95, 5.415-n_*.218, -3.385), r=0)
esf(.22, mat('#fff0b8', 1, emis=4), loc=(1.45, 4.28, -3.372), s=(1, 1, .05))
for hx, hw, hh in ((1.35, .46, .14), (1.98, .55, .09), (2.6, .42, .17)): esf(1, mat('#251b3d', 1), loc=(hx, 3.92, -3.368), s=(hw, hh, .015))
caixa(.08, 1.8, .07, branco, loc=(1.95, 4.65, -3.34), r=.02); caixa(2.3, .08, .07, branco, loc=(1.95, 4.65, -3.34), r=.02); caixa(2.8, .12, .3, branco, loc=(1.95, 3.56, -3.36), r=.03)
# vaso com planta no peitoril
cil(.17, .12, .26, mat('#b9603c', .7, bump=.3), loc=(1.25, 3.75, -3.28))
for i in range(38):
    a = random.uniform(0, 6.3); r = random.uniform(.05, .24)
    f = esf(.09, mat(random.choice(['#3f8f4a', '#52a85a', '#2f7440']), .5), loc=(1.25+math.cos(a)*r, 3.98+random.uniform(0, .32), -3.27+math.sin(a)*r*.4), s=(1, .28, .6), seg=14); gira(f, random.uniform(-.8, .8), random.uniform(0, 6), random.uniform(-.8, .8))
madeira = mat('#8d4c2b', .45, var=.3, escala=7, bump=.1)
caixa(2.8, .11, .52, madeira, loc=(-2.2, 4.3, -3.25), r=.02)
for i in range(5): d_ = cil(.34, .34, .045, mat('#f4efe4', .12, coat=.5), loc=(-3.2+i*.5, 4.72, -3.34)); d_.rotation_euler = (math.radians(80), 0, 0)
inox = mat('#d5d8df', .22, 1); tubo([(-3.6, 3.76, -3.22), (3.0, 3.76, -3.22)], .025, inox)
for i, c in enumerate(['#aeb4c0', '#c0704a', '#aeb4c0']):
    x = -3+i*.75; tubo([(x, 3.76, -3.18), (x, 3.45, -3.18)], .016, inox); cil(.24, .2, .27, mat(c, .28, 1), loc=(x, 3.22, -3.18))
# mesa
tampo = mat('#a9673a', .28, var=.28, escala=5, bump=.08, coat=.3)
caixa(2.05, .14, 1.32, tampo, loc=(1.0, 1.12, .15), r=.05)
for x in (.12, 1.88):
    for z in (-.38, .68): cil(.085, .065, 1.08, madeira, loc=(x, .54, z))
for x, z, c in [(1.74, -.2, '#f2c23e'), (1.84, .18, '#d9342f'), (1.62, .44, '#62a843')]:
    esf(.135, mat(c, .35, sss=.3, var=.15, escala=18), loc=(x, 1.32, z), s=(1, .95, 1)); tubo([(x, 1.44, z), (x+.02, 1.5, z)], .012, madeira)

# ---- fogao, fogo, vapor, luminaria
ferro = mat('#23222a', .35, .8)
caixa(1.15, .06, .9, ferro, loc=(1.95, 1.44, -2.95), r=.02)
for x in (1.62, 1.95, 2.28): esf(.05, mat('#c9ccd4', .3, 1), loc=(x, 1.2, -2.42))
cil(.34, .32, .42, mat('#c23a30', .22, .3, coat=.8), loc=(1.95, 1.8, -2.95)); cil(.355, .355, .05, mat('#e8c15a', .25, 1), loc=(1.95, 2.02, -2.95)); esf(.07, ferro, loc=(1.95, 2.09, -2.95))
for d in (-1, 1): tubo([(1.95+d*.33, 1.92, -2.95), (1.95+d*.45, 1.9, -2.95), (1.95+d*.33, 1.8, -2.95)], .025, ferro)
chamas = []
for i in range(14):
    a = i/14*6.283; x, z = 1.95+math.cos(a)*.35, -2.95+math.sin(a)*.3
    o = grupo('chama', None, (x, 1.47, z)); tubo([(0, 0, 0), (0, .08, 0), (.01, .18, 0)], [.04, .032, .003], mat('#ff7a18' if i % 2 else '#ffb21e', 1, emis=7), o); chamas.append(o)
lfogo = bpy.data.lights.new('fogo', 'POINT'); lfogo.color = lin('#ff7a20')[:3]; lfogo.energy = 30; obj('lf', lfogo, None, (1.95, 1.65, -2.35))
def vaporoso(a):
    m = bpy.data.materials.new('vapor'); m.use_nodes = True; nt = m.node_tree
    for n_ in list(nt.nodes): nt.nodes.remove(n_)
    out = nt.nodes.new('ShaderNodeOutputMaterial'); mx = nt.nodes.new('ShaderNodeMixShader'); tr = nt.nodes.new('ShaderNodeBsdfTransparent'); em = nt.nodes.new('ShaderNodeEmission')
    em.inputs['Color'].default_value = (1, .93, .86, 1); em.inputs['Strength'].default_value = 1.35
    lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = .5; inv = nt.nodes.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1
    mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = a
    nt.links.new(lw.outputs['Facing'], inv.inputs[1]); nt.links.new(inv.outputs[0], mul.inputs[0]); nt.links.new(mul.outputs[0], mx.inputs['Fac'])
    nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(em.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], out.inputs['Surface']); return m
vm = vaporoso(.09); vapor = [esf(.13, vm, loc=(1.95, 2.2, -2.95), seg=16) for _ in range(18)]
tubo([(-1.55, 7.2, -1.6), (-1.55, 4.75, -1.6)], .018, ferro)
cil(.12, .48, .38, mat('#e8a11c', .35, .4, coat=.5), loc=(-1.55, 4.55, -1.6), tampa=False).modifiers.new('s', 'SOLIDIFY').thickness = .02
esf(.14, mat('#ffe9b0', 1, emis=9), loc=(-1.55, 4.4, -1.6))
llamp = bpy.data.lights.new('lamp', 'POINT'); llamp.color = lin('#ffbe6a')[:3]; llamp.energy = 80; llamp.shadow_soft_size = .2; obj('ll', llamp, None, (-1.55, 4.15, -1.6))

# ================= galinha =================
PENA = mat('#f6f2e8', .62, sss=.25, sheen=.4); PENA2 = mat('#e9e2d3', .66, sss=.2, sheen=.4)
VERM = mat('#d9342a', .42, sss=.5); BICO = mat('#f2a11f', .3, coat=.4, sss=.2)
gal = grupo('galinha', loc=(.82, 1.19, .3)); gal.scale = (.92,)*3; corpo = grupo('corpo', gal)
casco = funde([esf(.4, PENA, corpo, (0, .57, 0), (1, .9, 1.15)), esf(.27, PENA, corpo, (0, .68, .2)), esf(.2, PENA, corpo, (0, .9, .3)), esf(.18, PENA, corpo, (0, 1.04, .34)), esf(.25, PENA, corpo, (0, .62, -.3), (1, .8, 1))], .02, 10)
def penas(alvo, n, m, tam, filtro=None):
    "camada de penas curtas coladas na superficie, apontando para tras e para baixo"
    me = bpy.data.meshes.new('p'); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=6, radius=1)
    bmesh.ops.scale(bm, vec=(.55, 1, .09), verts=bm.verts); bm.to_mesh(me); bm.free(); liso(me); me.materials.append(m)
    vs = alvo.data.vertices; idx = random.sample(range(len(vs)), min(n, len(vs))); fluxo = Vector((0, 1, -.55)).normalized()
    for i in idx:
        v = vs[i]; nor = v.normal.normalized()
        if filtro and not filtro(v.co): continue
        t_ = (fluxo - nor*fluxo.dot(nor))
        if t_.length < .1: continue
        t_.normalize(); t_ = (t_ + nor*.16).normalized(); lado = t_.cross(nor).normalized(); up = lado.cross(t_)
        o = bpy.data.objects.new('pn', me); col.objects.link(o); o.parent = alvo
        k = tam*random.uniform(.75, 1.25); o.matrix_parent_inverse = Matrix.Identity(4)
        o.matrix_basis = Matrix.Translation(v.co + nor*.004 + t_*k*.4) @ Matrix((lado, t_, up)).transposed().to_4x4() @ Matrix.Diagonal((k, k, k, 1))
penas(casco, 1100, PENA, .06)
for i in range(7):
    f = esf(.15, PENA2 if i % 2 else PENA, corpo, ((i-3)*.065, .83+random.uniform(-.03, .1), -.46-.02*abs(i-3)), (.3, .34, 1.45), 20); gira(f, .85, (i-3)*-.16, 0)
cab = grupo('cabeca', corpo, (0, 1.14, .36))
cranio = funde([esf(.25, PENA, cab, (0, 0, 0), (1, 1.02, .98)), esf(.18, PENA, cab, (0, -.1, 0))], .016, 8)
penas(cranio, 180, PENA, .032, lambda c: c.y > -.06 or c.z < -.12)
crista = funde([esf(.085, VERM, cab, (0, .25+(.045 if i == 1 else 0), .1-i*.095), (.55, 1.15, 1)) for i in range(3)], .011, 3)
gbolhos = []; palp = []
for d in (-1, 1):
    o = grupo('o', cab, (d*.112, .045, .185)); esf(.093, mat('#fdfdf8', .08, coat=1), o)
    esf(.05, mat('#f0a018', .1, coat=1), o, (d*.004, 0, .066), (1, 1, .5)); esf(.032, mat('#0b0708', .03, coat=1), o, (d*.005, 0, .09), (1, 1, .42)); esf(.012, mat('#ffffff', .1, emis=3), o, (.022, .026, .1))
    p_ = calota(.1, PENA, o, (0, 0, 0), .0); palp.append(p_); gbolhos.append(o)
    tubo([(d*.04, .17, .25), (d*.12, .19, .245), (d*.2, .15, .2)], [.018, .022, .012], mat('#4a3426', .7), cab)
sup = esf(.1, BICO, cab, (0, -.035, .26), (1, .55, 1.1)); 
tubo([(0, -.025, .24), (0, -.045, .34), (0, -.075, .41)], [.075, .045, .006], BICO, cab)
maxi = grupo('mandibula', cab, (0, -.085, .23)); tubo([(0, -.01, 0), (0, -.025, .08), (0, -.03, .14)], [.05, .032, .005], mat('#e28a14', .35, coat=.3), maxi)
for d in (-1, 1): esf(.05, VERM, cab, (d*.03, -.2, .21), (.8, 1.55, .75))
asas = []
for d in (-1, 1):
    a = grupo('asa', corpo, (d*.34, .76, .06))
    base = funde([esf(.2, PENA, a, (d*.07, -.13, -.08), (.42, .9, 1.25)), esf(.15, PENA, a, (d*.07, -.21, -.2), (.4, .8, 1.2))], .016, 6)
    for i in range(5):
        f = esf(.12, PENA2 if i % 2 == 0 else PENA, a, (d*(.1+i*.004), -.33+i*.028, -.27+i*.1), (.22, 1.15, .5), 18); gira(f, .7-i*.12, 0, d*.06)
    tubo([(-d*.14, -.02, -.05), (d*.02, -.05, -.05), (d*.08, -.2, -.12)], [.085, .085, .075], PENA, a)
    for j in range(22):
        h_ = random.random(); e_ = esf(.055, PENA2 if j % 3 == 0 else PENA, a, (d*(-.1+.17*h_)+d*.06, -.02-.17*h_+random.uniform(-.05, .05), random.uniform(-.06, .08)), (.3, 1.3, .6), 12); gira(e_, random.uniform(-.3, .3), 0, d*random.uniform(.2, .8))
    asas.append(a)
pata = mat('#eda12a', .5, bump=.6, escala=60, sss=.2)
for d in (-1, 1):
    tubo([(d*.14, .34, .02), (d*.155, .17, -.01), (d*.15, .045, .04)], [.05, .032, .034], pata, gal)
    for a_ in (-1, 0, 1):
        tubo([(d*.15, .04, .04), (d*.15+a_*.065, .03, .13), (d*.15+a_*.1, .018, .2)], [.03, .024, .014], pata, gal); esf(.012, mat('#6a4a20', .3), gal, (d*.15+a_*.105, .012, .215))
# penas soltas voando quando ela levanta a asa
soltas = []
for i in range(16):
    f = esf(.06, PENA, None, (0, -5, 0), (.4, .08, 1), 12); soltas.append((f, [random.uniform(-.9, .7), random.uniform(.2, 1.1), random.uniform(-.3, .7)], random.random()*6))

# ================= Alcides =================
PELE = mat('#a4623c', .48, sss=.35, var=.07, escala=28, bump=.04); LAB = mat('#8a4038', .35, sss=.4)
PELO = mat('#140d0b', .55); MOL = mat('#e6a010', .92, bump=.55, escala=90, sheen=.5, var=.05); MOL2 = mat('#c98609', .92, bump=.55, escala=90, sheen=.4)
jeans = mat('#2e4470', .85, bump=.5, escala=110, var=.2); tenis = mat('#f3efe8', .45)
al = grupo('alcides', loc=(-.62, 0, .25))
for d in (-1, 1):
    tubo([(d*.2, 1.02, 0), (d*.235, .6, .03), (d*.25, .19, .02)], [.185, .14, .12], jeans, al)
    funde([esf(.17, tenis, al, (d*.26, .13, .05), (.95, .75, 1.05)), esf(.14, tenis, al, (d*.265, .11, .24), (1, .72, 1.25))], .015, 5)
    funde([esf(.17, mat('#c5342f', .55), al, (d*.261, .06, .06), (.98, .34, 1.05)), esf(.145, mat('#c5342f', .55), al, (d*.265, .058, .24), (1.05, .38, 1.28))], .012, 3)
    tubo([(d*.2, .19, .26), (d*.3, .2, .17)], .012, mat('#d9443f', .6), al)
tronco = grupo('tronco', al)
funde([esf(.44, MOL, tronco, (0, 1.14, 0), (.98, .8, .76)), esf(.45, MOL, tronco, (0, 1.42, 0), (.95, 1, .74)), esf(.48, MOL, tronco, (0, 1.72, -.01), (1.02, .72, .72)), esf(.2, MOL, tronco, (-.34, 1.82, 0)), esf(.2, MOL, tronco, (.34, 1.82, 0)), cil(.4, .42, .2, MOL, tronco, (0, .98, 0))], .022, 8).scale = (1, 1, 1)
tubo([(-.36, .93, .12), (0, .92, .31), (.36, .93, .12)], .05, MOL2, tronco)
tubo([(-.24, 2.02, .06), (-.15, 1.94, .26), (0, 1.9, .31), (.15, 1.94, .26), (.24, 2.02, .06)], [.09, .075, .06, .075, .09], MOL2, tronco)
funde([esf(.3, MOL2, tronco, (0, 1.96, -.2), (1.15, .75, .75)), esf(.2, MOL2, tronco, (0, 2.08, -.19), (1.4, .6, .8))], .02, 6)
tubo([(-.27, 1.38, .3), (-.19, 1.17, .36), (.19, 1.17, .36), (.27, 1.38, .3)], .022, MOL2, tronco)
for d in (-1, 1):
    tubo([(d*.08, 1.92, .31), (d*.11, 1.74, .39), (d*.1, 1.54, .4)], .014, mat('#f4efe4', .7), tronco); cil(.02, .018, .07, inox, tronco, (d*.1, 1.51, .402))
hd = grupo('cabeca_al', tronco, (0, 2.5, .02))
tubo([(0, -.55, -.02), (0, -.3, 0)], [.165, .15], PELE, hd)
face = funde([esf(.43, PELE, hd, (0, .02, 0), (.95, 1.08, .95)), esf(.27, PELE, hd, (0, -.21, .12), (1.18, .86, 1)), esf(.15, PELE, hd, (-.2, -.1, .25), (1, .9, .8)), esf(.15, PELE, hd, (.2, -.1, .25), (1, .9, .8)),
              esf(.07, PELE, hd, (0, -.3, .33), (1.5, .8, .8)), esf(.11, PELE, hd, (-.13, .14, .33), (1.3, .55, .7)), esf(.11, PELE, hd, (.13, .14, .33), (1.3, .55, .7))], .016, 7)
for d in (-1, 1):
    esf(.115, PELE, hd, (d*.405, -.02, -.02), (.48, 1.05, .8)); tubo([(d*.43, .06, .02), (d*.47, .0, .01), (d*.435, -.07, .02)], .018, PELE, hd)
nariz = funde([esf(.062, PELE, hd, (0, -.095, .465), (1.1, .95, 1)), esf(.042, PELE, hd, (-.055, -.115, .44)), esf(.042, PELE, hd, (.055, -.115, .44)), esf(.036, PELE, hd, (0, .0, .415), (.9, 2.2, 1))], .009, 4)
olhos = []
for d in (-1, 1):
    o = grupo('olho', hd, (d*.148, .045, .322)); esf(.112, mat('#f8f4ee', .06, coat=1, sss=.2), o, s=(1, 1.02, .82))
    ir = grupo('iris', o); esf(.054, mat('#5a2c12', .08, coat=1, var=.4, escala=120), ir, (0, 0, .072), (1, 1, .5)); esf(.027, mat('#060404', .02, coat=1), ir, (0, 0, .097), (1, 1, .42)); esf(.013, mat('#ffffff', .1, emis=4), ir, (.022, .028, .108))
    ps = calota(.122, PELE, o, (0, 0, 0), .0); pi = calota(.119, PELE, o, (0, 0, 0), .0); olhos.append((o, ir, ps, pi))
sobr = []
for d in (-1, 1):
    g_ = grupo('sobr', hd, (d*.155, .215, .41)); tubo([(-.115, -.018, -.028), (-.03, .022, .012), (.04, .022, .012), (.115, -.018, -.03)], [.016, .034, .03, .012], PELO, g_); sobr.append(g_)
# cabelo curtinho: milhares de fios
def fios(n, raio_fio, comp, pontos, nome, pai):
    cu = bpy.data.curves.new(nome, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1; cu.bevel_resolution = 0; cu.resolution_u = 2
    for co, nor in pontos:
        sp = cu.splines.new('POLY'); sp.points.add(1)
        fim = co + nor*comp*random.uniform(.7, 1.3) + Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1)))*comp*.5
        for p_, v, r in zip(sp.points, (co, fim), (raio_fio, raio_fio*.35)): p_.co = (*v, 1); p_.radius = r
    cu.materials.append(PELO); return obj(nome, cu, pai)
def amostra(o, filtro, n):
    me = o.data; cand = [(o.matrix_world @ p.center, p.normal.copy(), p) for p in me.polygons]
    return [(p.center.copy(), p.normal.copy()) for _, _, p in cand if filtro(p.center)]
def scalp(c):   # coordenadas locais da malha da face (origem no centro da cabeca)
    x, y, z = c.x, -c.y, c.z     # y aqui e para a frente
    hz = z + (face.location.z - hd.location.z if False else 0)
    return hz > .2 + max(0, y)*.62 - max(0, -y)*.75 - (0 if abs(x) < .36 else -.04)
bpy.context.view_layer.update()
off = face.location.copy()
pts = [(p.center.copy(), p.normal.copy()) for p in face.data.polygons if scalp(p.center + off)]
pts = random.sample(pts, min(3800, len(pts)))
cab_o = fios(len(pts), .0055, .028, pts, 'cabelo', face)
# bigode e cavanhaque
tubo([(-.21, -.255, .37), (-.11, -.185, .46), (0, -.17, .485), (.11, -.185, .46), (.21, -.255, .37)], [.008, .042, .03, .042, .008], PELO, hd)
pts = []
for i in range(900):
    x = random.uniform(-.2, .2); u = abs(x)/.2
    pts.append((P(x, -.175-.085*u*u + random.uniform(-.028, .02), .49-.115*u*u), Vector((x*.5, -1, -.35)).normalized()))
fios(900, .004, .035, pts, 'bigode_f', hd)
cav = funde([esf(.085, PELO, hd, (0, -.435, .3), (1.25, .85, .7)), esf(.05, PELO, hd, (0, -.385, .36), (.7, .8, .5))], .012, 3)
pts = [(p.center.copy() + Vector((0, 0, 0)), p.normal.copy()) for p in cav.data.polygons]; fios(600, .0038, .03, random.sample(pts, min(600, len(pts))), 'cav_f', cav)
boca = grupo('boca', hd, (0, -.29, .385))
int_ = esf(.085, mat('#2a0a0c', .6), boca, (0, 0, -.008), (1, 1, .45))
dent = caixa(.11, .028, .03, mat('#f6f0e6', .15, coat=.6), boca, (0, .026, .026), .01)
lsup = tubo([(-.095, 0, .004), (-.04, .028, .038), (.04, .028, .038), (.095, 0, .004)], [.008, .016, .016, .008], LAB, boca)
linf = tubo([(-.095, 0, .004), (-.035, -.03, .036), (.035, -.03, .036), (.095, 0, .004)], [.01, .026, .026, .01], LAB, boca)
# bracos e maos
def mao_nova(d):
    m = grupo('mao', tronco); funde([esf(.092, PELE, m, (0, 0, 0), (1, 1.05, .62)), esf(.07, PELE, m, (0, -.06, 0), (1, 1, .65))], .01, 4)
    for i in range(4):
        x = (i-1.5)*.044; tubo([(x, .05, .0), (x*1.08, .13, .035), (x*1.1, .15, .095)], [.027, .024, .019], PELE, m)
    tubo([(-d*.06, -.02, .02), (-d*.125, .045, .065), (-d*.12, .09, .11)], [.034, .028, .02], PELE, m); return m
bracos = []
for d in (-1, 1):
    br = tubo([(d*.42, 1.84, 0), (d*.66, 1.45, .12), (d*.42, 1.45, .55)], [.15, .12, .085], MOL, tronco)
    punho = tubo([(d*.45, 1.45, .5), (d*.42, 1.45, .56)], .09, MOL2, tronco)
    bracos.append((d, br, punho, mao_nova(d)))
panela = grupo('panela', tronco); alu = mat('#9aa1b2', .26, 1, bump=.05, escala=50)
cil(.27, .235, .25, alu, panela, tampa=False).modifiers.new('s', 'SOLIDIFY').thickness = .02
cil(.232, .232, .02, alu, panela, (0, -.12, 0))
tubo([(math.cos(a)*.272, .125, math.sin(a)*.272) for a in [i*math.pi/10 for i in range(21)]], .018, inox, panela)
tubo([(.26, .06, 0), (.4, .07, 0), (.56, .06, 0)], [.03, .036, .03], mat('#1c1719', .4), panela)

# ================= luz, mundo, camera =================
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = lin('#8fa3c8'); bg.inputs[1].default_value = .26
def area(loc, alvo, e, cor, tam):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.color = lin(cor)[:3]; l.size = tam; o = obj('l', l, None, loc)
    o.rotation_euler = (P(*alvo)-P(*loc)).to_track_quat('-Z', 'Y').to_euler(); return o
area((3.2, 5.0, 4.0), (0, 1.8, 0), 300, '#ffd39a', 1.8)
area((-4.5, 3.6, -.8), (0, 2.0, 0), 230, '#5a8fff', 1.0)
area((1.95, 4.6, -3.0), (.2, 1.4, .6), 260, '#ff9a48', 1.8)
area((-1.5, 1.4, 5.5), (0, 1.8, 0), 55, '#ffd9c0', 3.0)
area((.4, 6.0, -1.0), (.4, 0, -.6), 90, '#fff2e0', 3.5)
# poeira dourada no ar
po = grupo('poeira'); pm = mat('#ffe3b5', 1, emis=.45)
for i in range(60): esf(random.uniform(.002, .006), pm, po, (random.uniform(-3, 3), random.uniform(1, 5), random.uniform(-2.5, 2.5)), seg=6)
cd = bpy.data.cameras.new('c'); cam = obj('cam', cd); sc.camera = cam
cd.sensor_fit = 'VERTICAL'; cd.dof.use_dof = True; cd.dof.aperture_fstop = .42
foco = grupo('foco'); cd.dof.focus_object = foco

# ================= animacao =================
def su(u): u = max(0, min(1, u)); return u*u*(3-2*u)
def mix(a, b, u): return [x+(y-x)*u for x, y in zip(a, b)]
boc = T['boca']
def pose(t):
    i = 1 if t >= T['t'][1][0] else 0; k = t-T['t'][i][0]; d = T['t'][i][1]-T['t'][i][0]
    susto = i == 1 or k > d*.62; v = boc[min(len(boc)-1, int(round(t*15)))]
    rec = su((k-d*.62)/.3) if i == 0 else 1
    al.location = P(-.62-.12*rec-(.55 if i == 1 else 0)+(math.sin(t*40)*.008 if i == 0 and susto and k < d*.8 else 0), 0, .25)
    gira(al, 0, .28, 0)
    tronco.location = P(0, math.sin(t*2.2)*.014, 0); gira(tronco, -.05*rec if i == 0 else 0, 0, math.sin(t*1.3)*.012)
    gira(hd, (-.06 if susto else .04+math.sin(t*1.9)*.025), (.36 if susto else .1+math.sin(t*.9)*.14), math.sin(t*1.1)*.04)
    pisca = max(0, 1-abs(((t+.9) % 2.7)-.08)/.08)
    for j, (o, ir, ps, pi) in enumerate(olhos):
        ab = 1.12 if susto else .78
        ps.rotation_euler = (math.radians(-62*ab*(1-pisca)+8), 0, 0); pi.rotation_euler = (math.radians(180+58*ab*(1-pisca)-5), 0, 0)
        ir.location = P(.028 if susto else math.sin(t*1.3)*.016, -.008 if susto else math.sin(t*.8)*.008, 0); ir.scale = (.86,)*3 if susto else (1,)*3
    for j, s_ in enumerate(sobr):
        s_.location = P((1 if j else -1)*.155, .215+(.055 if susto else math.sin(t*2.4)*.008), .41); gira(s_, 0, 0, (1 if j else -1)*(-.24 if susto else .05))
    abre = 1.0 if (i == 0 and susto and k < d*.85) else 0
    esc(boca, 1-.3*abre, .55+.95*abre, 1)
    dent.hide_render = bool(abre)
    sob = su((k-d*.62)/.35) if i == 0 else 1
    for d_, br, punho, mao in bracos:
        ma = (-.45, 1.42+sob*.12, .56) if d_ < 0 else (.47, 1.42+sob*.1, .62)
        cot = (d_*.66, 1.44+sob*.05, .14); om = (d_*.42, 1.84, 0)
        mexe(br, [om, cot, tuple(a-(a-b)*.14 for a, b in zip(ma, cot))])
        mexe(punho, [tuple(a-(a-b)*.24 for a, b in zip(ma, cot)), tuple(a-(a-b)*.11 for a, b in zip(ma, cot))])
        mao.location = P(*ma); gira(mao, .15, -d_*.5, d_*.95)
    panela.location = P(-.2, 1.43+sob*.12, .68); gira(panela, .12, 0, math.sin(t*14)*(.035 if susto and i == 0 else .006))
    # galinha
    fala = i == 1 and k > d*.55; asa = su((k-d*.3)/.3) if i == 1 else 0
    resp = math.sin(t*3.1); corpo.location = P(0, resp*.012+(math.sin(asa*math.pi)*.07), 0); esc(corpo, 1+resp*.008, 1-resp*.008, 1)
    if i == 0:
        gira(cab, .18 if susto else math.sin(t*5)*.05+max(0, math.sin(t*1.6))**8*.3, -.55+su((k-d*.55)/.4)*.35, math.sin(t*2.1)*.09)
    else:
        gira(cab, -.06+(v*.08 if fala else 0), -.05+su((k-d*.5)/.3)*.12, -.14*su((k-d*.45)/.25))
    pg = max(0, 1-abs((t % 3.3)-.1)/.09)
    for p_ in palp: p_.rotation_euler = (math.radians(-55+125*pg+(8 if i == 1 else 0)), 0, 0)
    gira(maxi, (v*.7 if fala else 0), 0, 0)
    a0 = asas[0]; a0.location = P(-.34+asa*.05, .76+asa*.04, .06+asa*.14); gira(a0, -asa*.25, asa*.3, -asa*2.45+math.sin(t*22)*.05*(asa*(1-asa)*4)); a0.scale = (1+asa*.15,)*3
    gira(asas[1], 0, 0, asa*.14+math.sin(t*3)*.02)
    q = k-d*.3 if i == 1 else -1
    for f, vel, fase in soltas:
        if q > 0:
            f.location = P(.5+vel[0]*min(q, 1.6)*.7+math.sin(q*3+fase)*.08, 2.0+vel[1]*q*.9-.34*q*q, .45+vel[2]*min(q, 1.6)*.6); gira(f, q*2+fase, q*3, fase)
        else: f.location = P(0, -5, 0)
    for j, o in enumerate(chamas): o.scale = (1, 1, .7+.55*abs(math.sin(t*9+j*2.3))); gira(o, 0, 0, math.sin(t*11+j)*.2)
    lfogo.energy = 30+9*math.sin(t*17)+6*math.sin(t*29)
    for j, o in enumerate(vapor):
        q_ = (t*.42+j/len(vapor)) % 1
        o.location = P(1.95+math.sin(q_*6+j)*.16*q_, 2.12+q_*1.7, -2.95+math.cos(j)*.08); o.scale = (.35+q_*1.15,)*3
    po.location = P(math.sin(t*.25)*.12, math.sin(t*.4)*.1, 0)
    # camera: aproximacao, zoom no susto, volta pela galinha
    if i == 0:
        if k < d*.62:
            u = su(k/(d*.62)); p = mix([-2.7, 3.35, 9.8], [.5, 2.55, 7.6], u); a = mix([0, 1.9, 0], [0, 1.85, 0], u); lente = 36; fo = [-.1, 2.3, .4]
        else:
            u = su((k-d*.62)/.35); p = mix([.5, 2.55, 7.6], [.25, 2.45, 5.0], u); a = mix([0, 1.85, 0], [-.55, 2.33, .2], u); lente = 36-4*u; fo = mix([-.1, 2.3, .4], [-.6, 2.55, .65], u)
    else:
        u = su(k/d); z = su((k-d*.55)/.3); p = mix([2.6, 1.75, 3.8], [.6, 1.95, 3.8], u); p = mix(p, [.75, 2.0, 3.9], z); a = mix([.68, 1.95, .25], [.62, 2.02, .3], z); lente = 38; fo = [.82, 2.25, .66]
        if d*.55 < k < d*.55+.3: p[0] += math.sin(t*90)*.03; p[1] += math.cos(t*77)*.025
    cam.location = P(*p); cam.rotation_euler = (P(*a)-P(*p)).to_track_quat('-Z', 'Y').to_euler(); cd.angle_y = math.radians(lente); foco.location = P(*fo)

r = sc.render; r.engine = 'CYCLES'; c = sc.cycles; c.device = 'CPU'; c.samples = 20; c.use_adaptive_sampling = True; c.adaptive_threshold = .09
c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 3; c.transparent_max_bounces = 4
r.resolution_x = 648; r.resolution_y = 1152; r.resolution_percentage = 100; r.use_persistent_data = True; r.image_settings.file_format = 'PNG'
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .05
os.makedirs(f'{D}/q', exist_ok=True)
quadros = [int(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else range(int(T['fim']*FPS))
import time
for f in quadros:
    saida = f'{D}/q/f{f:04d}.png'
    if os.path.exists(saida): continue
    pose(f/FPS); r.filepath = saida; a = time.time(); bpy.ops.render.render(write_still=True); print('QUADRO', f, round(time.time()-a, 1), flush=True)

# Teste de 10 s de "O motorista". Uso: python cena.py [quadro ...]  (sem quadro = tudo)
import bpy, math, sys, random
from mathutils import Vector
FPS, N = 12, 120
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
random.seed(3)

def mat(n, c, rough=0.6, emit=0):
    m = bpy.data.materials.new(n); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*c, 1); b.inputs["Roughness"].default_value = rough
    if emit:
        b.inputs["Emission Color"].default_value = (*c, 1); b.inputs["Emission Strength"].default_value = emit
    return m
pele = mat("pele", (0.55, 0.36, 0.25)); pele_m = mat("pm", (0.55, 0.45, 0.33), 0.35)
preto = mat("preto", (0.008, 0.006, 0.005), 0.25); branco = mat("branco", (0.85, 0.82, 0.7), 0.2)
amarelo = mat("iris", (0.6, 0.28, 0.01), 0.2); vinho = mat("boca", (0.09, 0.004, 0.006))
camisa = mat("camisa", (0.1, 0.3, 0.55)); calca = mat("calca", (0.02, 0.03, 0.08))
banco = mat("banco", (0.02, 0.12, 0.3)); metal = mat("ferro", (0.8, 0.55, 0.05), 0.3)
lata = mat("lata", (0.55, 0.56, 0.52)); piso = mat("piso", (0.08, 0.08, 0.09))
ceu = mat("ceu", (0.35, 0.6, 0.95), 1, 1.2); predio = mat("predio", (0.5, 0.25, 0.15), 1, 0.4)
luz = mat("lamp", (1, 0.95, 0.85), 1, 3)

def finish(o, m, smooth=True, parent=None):
    o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
    if parent: o.parent = parent
    return o
def bola(loc, s, m, parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, location=loc)
    o = bpy.context.object; o.scale = s; return finish(o, m, True, parent)
def caixa(loc, s, m, bev=0.04, parent=None):
    bpy.ops.mesh.primitive_cube_add(location=loc)
    o = bpy.context.object; o.scale = (s[0]/2, s[1]/2, s[2]/2)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    md = o.modifiers.new("b", "BEVEL"); md.width = bev; md.segments = 3
    return finish(o, m, True, parent)
def tubo(a, b, r, m, parent=None):
    a, b = Vector(a), Vector(b); d = b - a
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d.length, location=(a+b)/2)
    o = bpy.context.object; o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y")
    return finish(o, m, True, parent)
def vazio(loc, parent=None):
    o = bpy.data.objects.new("e", None); sc.collection.objects.link(o); o.location = loc
    if parent: o.parent = parent
    return o
def arco(pts, r, m, parent):
    cu = bpy.data.curves.new("c", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = r; cu.use_fill_caps = True
    s = cu.splines.new("BEZIER"); s.bezier_points.add(len(pts)-1)
    for bp, p in zip(s.bezier_points, pts):
        bp.co = p; bp.handle_left_type = bp.handle_right_type = "AUTO"
    o = bpy.data.objects.new("c", cu); sc.collection.objects.link(o); o.parent = parent
    cu.materials.append(m); return o

# cabeça virada para -Y (onde fica a câmera)
def cabeca(loc, skin, cabelo, monstro=False):
    h = vazio(loc)
    bola((0,0,0), (0.30, 0.28, 0.36), skin, h)
    for x in (-0.115, 0.115):
        bola((x, -0.235, 0.06), (0.09,0.06,0.09) if monstro else (0.06,0.04,0.06), branco, h)
        bola((x, -0.292 if monstro else -0.272, 0.06), (0.042,0.015,0.042) if monstro else (0.028,0.012,0.028), amarelo if monstro else preto, h)
        if monstro: bola((x, -0.307, 0.06), (0.016,0.006,0.03), preto, h)
    bola((0, -0.28, -0.04), (0.045,0.05,0.07), skin, h)
    bola((0, 0.03, 0.14), (0.325, 0.30, 0.27), cabelo, h)
    for x in (-0.3, 0.3): bola((x, 0, 0), (0.04,0.05,0.08), skin, h)
    return h

# ônibus
caixa((0, 2, -0.1), (3.4, 9, 0.2), piso)
caixa((0, 2, 2.95), (3.4, 9, 0.1), lata)
for x in (-1.65, 1.65):
    caixa((x, 2, 0.6), (0.1, 9, 1.2), lata); caixa((x, 2, 2.6), (0.1, 9, 0.6), lata)
    for y in (-1.5, 0, 1.5, 3, 4.5): caixa((x, y, 1.75), (0.12, 0.14, 1.2), lata)
    tubo((x*0.6, -2, 2.6), (x*0.6, 6, 2.6), 0.035, metal)
    for y in (0.6, 3.2): tubo((x*0.36, y, 0), (x*0.36, y, 2.9), 0.035, metal)
caixa((0, 6.4, 1.4), (3.4, 0.1, 2.9), lata)
for y in (0.2, 2.2, 4.2): caixa((0, y, 2.88), (0.5, 1.0, 0.04), luz)
# paisagem passando nas janelas
for side in (-3.2, 3.2):
    caixa((side*1.4, 2, 2), (0.1, 30, 8), ceu)
    g = vazio((0,0,0))
    for i in range(24):
        hgt = random.uniform(0.8, 2.4)
        caixa((side, -8 + i*1.1, hgt/2), (0.3, 0.8, hgt), predio, parent=g)
    g.keyframe_insert("location", frame=1); g.location.y = -7; g.keyframe_insert("location", frame=N)

# passageiros
cab = [mat("h%d"%i, c) for i, c in enumerate([(0.03,0.012,0.004),(0.008,0.006,0.005),(0.2,0.07,0.01),(0.3,0.3,0.3)])]
roupas = [mat("r%d"%i, c) for i, c in enumerate([(0.6,0.03,0.03),(0.75,0.45,0.02),(0.04,0.3,0.1),(0.3,0.05,0.4)])]
heads = []
i = 0
for y in (1.6, 3.0, 4.4):
    for x in (-0.95, 0.95):
        caixa((x, y+0.35, 0.85), (0.9, 0.18, 1.1), banco, 0.1); caixa((x, y, 0.45), (0.9, 0.7, 0.18), banco, 0.08)
        bola((x, y, 0.95), (0.3, 0.22, 0.45), roupas[i % 4])
        heads.append(cabeca((x, y-0.02, 1.62), pele, cab[(i+1) % 4])); i += 1
# narrador, sozinho na frente
caixa((-0.55, 0.75, 0.85), (0.8, 0.18, 1.0), banco, 0.1)
bola((-0.55, 0.45, 0.95), (0.28, 0.2, 0.42), roupas[0])
narr = cabeca((-0.55, 0.42, 1.55), pele, cab[0])
boca_n = bola((0, -0.265, -0.15), (0.05, 0.02, 0.025), vinho, narr)

# motorista: corpo de frente para o volante (+Y -> -Y), cabeça girada para trás
dx, dy = 0.55, -0.55
caixa((dx, dy+0.05, 0.55), (0.7, 0.6, 0.18), banco, 0.08)
corpo = bola((dx, dy, 1.02), (0.36, 0.25, 0.5), camisa)
for x in (-0.14, 0.14): tubo((dx+x, dy, 0.65), (dx+x, dy-0.4, 0.5), 0.1, calca)
tubo((dx, dy, 1.45), (dx, dy, 1.75), 0.07, pele_m)
bpy.ops.mesh.primitive_torus_add(major_radius=0.3, minor_radius=0.035, location=(dx, dy-0.55, 1.0), rotation=(math.radians(60),0,0))
finish(bpy.context.object, preto)
# braços que dobram para trás até o volante
for s in (-1, 1):
    tubo((dx+s*0.3, dy, 1.3), (dx+s*0.6, dy+0.15, 0.95), 0.07, camisa)
    tubo((dx+s*0.6, dy+0.15, 0.95), (dx+s*0.26, dy-0.52, 1.02), 0.05, pele_m)
    bola((dx+s*0.26, dy-0.52, 1.02), (0.07,0.07,0.09), pele_m)
m = cabeca((dx, dy, 2.0), pele_m, preto, True)
bola((0, 0.02, 0.34), (0.3, 0.27, 0.08), camisa, m); caixa((0, -0.24, 0.3), (0.34, 0.16, 0.04), preto, 0.01, m)  # quepe
m.scale = (1.12, 1.12, 1.12)
# sorriso largo com dentes
arco([(-0.2,-0.21,-0.11), (-0.1,-0.262,-0.19), (0,-0.275,-0.205), (0.1,-0.262,-0.19), (0.2,-0.21,-0.11)], 0.028, vinho, m)
for k in range(-4, 5):
    caixa((k*0.032, -0.283 + abs(k)*0.006, -0.195 + (k*0.032)**2*2.3), (0.026, 0.02, 0.03), branco, 0.006, m)
# pálpebras de baixo para cima
for x in (-0.115, 0.115):
    p = bola((x, -0.262, -0.035), (0.1, 0.065, 0.004), pele_m, m)
    for f, z, hz in ((28,-0.035,0.004),(30,0.055,0.095),(31,0.055,0.095),(33,-0.035,0.004),
                     (96,-0.035,0.004),(98,0.055,0.095),(99,0.055,0.095),(101,-0.035,0.004)):
        p.location = (x,-0.275 if hz > 0.05 else -0.15,z); p.scale = (0.1,0.065,hz)
        p.keyframe_insert("location", frame=f); p.keyframe_insert("scale", frame=f)
# língua que conta os passageiros
lingua = arco([(0,-0.26,-0.2), (0.03,-0.4,-0.27), (0.14,-0.55,-0.24), (0.26,-0.62,-0.16)], 0.022, mat("lingua", (0.45,0.02,0.06), 0.3), m)
lingua.data.bevel_factor_end = 0
for f, v in ((84,0),(96,1),(N,1)):
    lingua.data.bevel_factor_end = v; lingua.data.keyframe_insert("bevel_factor_end", frame=f)

# animação das cabeças
def key(o, path, f, v):
    setattr(o, path, v); o.keyframe_insert(path, frame=f)
for f, r in ((1,(0,0,0)), (14,(0,0.22,-0.12)), (34,(0,0.22,-0.12)), (40,(0,-0.3,0.15)), (N,(0,-0.12,0.05))):
    key(m, "rotation_euler", f, r)
for k, h in enumerate(heads + [narr]):
    for f in range(40 + k, N, 9):
        key(h, "location", f, h.location + Vector((0,0,random.uniform(-0.012,0.012))))
for f, r in ((48,(0,0,0)), (62,(0,0,0)), (70,(0,0,-0.45)), (84,(0,0,-0.45)), (90,(0,0,0))):
    key(narr, "rotation_euler", f, r)

# luzes e câmeras
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs["Color"].default_value = (0.25,0.28,0.35,1)
def area(loc, e, size, cor, alvo):
    l = bpy.data.lights.new("a", "AREA"); l.energy = e; l.size = size; l.color = cor
    o = bpy.data.objects.new("a", l); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(alvo)-Vector(loc)).to_track_quat("-Z","Y").to_euler()
area((-0.6,-2.2,2.6), 55, 1.0, (1,0.92,0.8), (0.4,-0.4,1.6))
area((0,2.5,2.8), 60, 1.6, (1,0.96,0.9), (0,2.5,0))
area((1.5,-0.2,2.1), 18, 0.5, (0.5,0.7,1), (0.55,-0.55,1.9))
def camera(f, pos0, pos1, alvo0, alvo1, lens, dur):
    c = bpy.data.cameras.new("c"); c.lens = lens
    o = bpy.data.objects.new("c", c); sc.collection.objects.link(o)
    for fr, p, a in ((f, pos0, alvo0), (f+dur, pos1, alvo1)):
        key(o, "location", fr, Vector(p))
        key(o, "rotation_euler", fr, (Vector(a)-Vector(p)).to_track_quat("-Z","Y").to_euler())
    mk = sc.timeline_markers.new("m%d"%f, frame=f); mk.camera = o
    return o
sc.camera = camera(1,  (0.4,-3.1,2.0), (0.5,-2.55,2.0), (dx,dy,1.95), (dx,dy,1.95), 58, 39)      # rosto
camera(40, (-0.1,-3.0,2.25), (-0.05,-2.8,2.2), (0.1,0.6,1.45), (0.15,0.6,1.5), 30, 23)             # o ônibus
camera(64, (-0.6,-1.5,1.68), (-0.58,-1.25,1.66), (-0.5,0.45,1.55), (-0.5,0.45,1.56), 48, 19)      # narrador
camera(84, (0.25,-2.9,1.85), (0.4,-2.45,1.9), (dx+0.02,dy,1.88), (dx+0.02,dy,1.9), 55, 36)          # língua

r = sc.render
r.engine = "CYCLES"; sc.cycles.samples = 16; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4
r.resolution_x, r.resolution_y = 540, 960; r.fps = FPS; r.use_persistent_data = True
sc.view_settings.look = "AgX - Medium High Contrast"
quadros = [int(a) for a in sys.argv[1:]] or range(1, N+1)
for f in quadros:
    sc.frame_set(f)
    for mk in sc.timeline_markers:
        if mk.frame <= f: cam = mk.camera
    sc.camera = cam
    r.filepath = "//quadros/%04d.png" % f if False else "quadros/%04d.png" % f
    import os; r.filepath = os.path.abspath(r.filepath)
    bpy.ops.render.render(write_still=True)

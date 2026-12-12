import bpy, bmesh, math, sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

ARGS = sys.argv[sys.argv.index("--") + 1:]
OUT_DIR = ARGS[0]
SIZE = int(ARGS[1]) if len(ARGS) > 1 else 512

HIDE = "#c2a27a"
RED = "#b5432f"
WOOD = "#4a3524"
DOOR = "#3a2a1c"
BADGE = "#4a3726"
SIDES = 7
ROT = math.pi / 2 + math.pi / SIDES

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
COLOURS = {}


def lin(h):
    h = h.lstrip("#")
    return tuple((int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4))


def mat(hexcode):
    if hexcode not in COLOURS:
        m = bpy.data.materials.new(hexcode)
        m.use_nodes = True
        b = m.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value = (*lin(hexcode), 1)
        b.inputs["Roughness"].default_value = 0.85
        COLOURS[hexcode] = m
    return COLOURS[hexcode]


def link(name, bm, hexcode):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    o.data.materials.append(mat(hexcode))
    o["hex"] = hexcode
    scene.collection.objects.link(o)
    return o


def ring(bm, r, z, sides=SIDES, rot=ROT):
    return [bm.verts.new((r * math.cos(rot + 2 * math.pi * i / sides), r * math.sin(rot + 2 * math.pi * i / sides), z)) for i in range(sides)]


def cone(name, rb, z0, z1, hexcode):
    bm = bmesh.new()
    bot = ring(bm, rb, z0)
    bm.faces.new(list(reversed(bot)))
    apex = bm.verts.new((0, 0, z1))
    for i in range(SIDES):
        bm.faces.new((bot[i], bot[(i + 1) % SIDES], apex))
    return link(name, bm, hexcode)


def frustum(name, rb, rt, z0, z1, hexcode):
    bm = bmesh.new()
    bot = ring(bm, rb, z0)
    top = ring(bm, rt, z1)
    for i in range(SIDES):
        j = (i + 1) % SIDES
        bm.faces.new((bot[i], bot[j], top[j], top[i]))
    return link(name, bm, hexcode)


def pole(name, p0, p1, r, hexcode):
    p0, p1 = Vector(p0), Vector(p1)
    d = (p1 - p0).normalized()
    side = d.cross(Vector((0, -1, 0))).normalized() * r
    back = d.cross(side).normalized() * r * 0.6
    bm = bmesh.new()
    a = [bm.verts.new(p0 + side), bm.verts.new(p0 - back), bm.verts.new(p0 - side), bm.verts.new(p0 + back)]
    b = [bm.verts.new(p1 + side), bm.verts.new(p1 - back), bm.verts.new(p1 - side), bm.verts.new(p1 + back)]
    for i in range(4):
        j = (i + 1) % 4
        bm.faces.new((a[i], a[j], b[j], b[i]))
    bm.faces.new(list(reversed(a)))
    bm.faces.new(b)
    return link(name, bm, hexcode)


def door(name, hexcode):
    rb, h = 0.2, 0.36
    front = ROT + 2 * math.pi * 3 / SIDES + math.pi / SIDES
    apothem = rb * math.cos(math.pi / SIDES)
    nx, ny = math.cos(front), math.sin(front)
    tx, ty = -ny, nx
    def on_face(t, z):
        k = 1 - z / h
        return (nx * (apothem * k + 0.02) + tx * t, ny * (apothem * k + 0.02) + ty * t, z)
    bm = bmesh.new()
    w = 0.05
    vs = [bm.verts.new(on_face(-w, 0.0)), bm.verts.new(on_face(w, 0.0)), bm.verts.new(on_face(0, 0.19))]
    bm.faces.new(vs)
    return link(name, bm, hexcode)


H = 0.36
cone("hide", 0.2, 0.0, H, HIDE)
frustum("band", 0.207, 0.172, 0.0, 0.085, RED)
door("door", DOOR)
for k, (dx, dy) in enumerate(((-0.07, 0.0), (0.075, 0.01), (0.0, 0.05))):
    pole(f"pole{k}", (dx * 0.12, dy * 0.12, H - 0.015), (dx, dy, H + 0.11), 0.011, WOOD)

ELEV = math.radians(22)
cam_data = bpy.data.cameras.new("cam")
cam_data.type = "ORTHO"
cam_data.ortho_scale = 0.56
cam = bpy.data.objects.new("cam", cam_data)
scene.collection.objects.link(cam)
dist = 5
target = Vector((0, 0, 0.215))
cam.location = target + Vector((0, -dist * math.cos(ELEV), dist * math.sin(ELEV)))
cam.rotation_euler = (math.pi / 2 - ELEV, 0, 0)
scene.camera = cam

SUN_DIR = Vector((-0.55, -0.6, 0.75)).normalized()
sun_data = bpy.data.lights.new("sun", "SUN")
sun_data.energy = 4.0
sun_data.color = (1.0, 0.88, 0.72)
sun = bpy.data.objects.new("sun", sun_data)
sun.rotation_euler = Vector((0, 0, 1)).rotation_difference(SUN_DIR).to_euler()
scene.collection.objects.link(sun)

world = bpy.data.worlds.new("w")
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (*lin("#c9b48f"), 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.9

for engine in ("BLENDER_EEVEE", "BLENDER_EEVEE_NEXT"):
    try:
        scene.render.engine = engine
        break
    except TypeError:
        continue
scene.render.film_transparent = True
scene.render.resolution_x = SIZE
scene.render.resolution_y = SIZE
scene.view_settings.view_transform = "Standard"
scene.render.filepath = f"{OUT_DIR}/tent_render.png"
bpy.ops.render.render(write_still=True)


def srgb(h):
    h = h.lstrip("#")
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]


def shade(hexcode, normal):
    base = srgb(hexcode)
    lit = 0.72 + 0.48 * max(0.0, normal.dot(SUN_DIR))
    warm = (1.0, 0.95, 0.88)
    return "#" + "".join(f"{max(0, min(255, int(c * lit * w))):02x}" for c, w in zip(base, warm))


view_dir = (cam.matrix_world.to_quaternion() @ Vector((0, 0, -1))).normalized()
polys = []
for o in scene.objects:
    if o.type != "MESH":
        continue
    mw = o.matrix_world
    for p in o.data.polygons:
        n = (mw.to_3x3() @ p.normal).normalized()
        if o.name != "door" and n.dot(view_dir) >= 0:
            continue
        pts = [mw @ o.data.vertices[i].co for i in p.vertices]
        proj = [world_to_camera_view(scene, cam, v) for v in pts]
        depth = sum(v.z for v in proj) / len(proj)
        layer = 3 if o.name.startswith("pole") else (2 if o.name == "door" else (1 if o.name == "band" else 0))
        if o.name.startswith("pole"):
            depth = max(v.y for v in pts)
        polys.append(((-layer, depth), [(v.x * 64, (1 - v.y) * 64) for v in proj], shade(o["hex"], n)))

polys.sort(key=lambda t: t[0], reverse=True)

def svg(with_badge):
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">']
    if with_badge:
        parts.append(f'<rect x="1" y="1" width="62" height="62" rx="14" fill="{BADGE}"/>')
        parts.append('<g transform="translate(32 32.5) scale(0.8) translate(-32 -32)">')
    for _, pts, colour in polys:
        d = " ".join(f"{x:.2f},{y:.2f}" for x, y in pts)
        parts.append(f'<polygon points="{d}" fill="{colour}" stroke="{colour}" stroke-width="0.25" stroke-linejoin="round"/>')
    if with_badge:
        parts.append("</g>")
    parts.append("</svg>")
    return "\n".join(parts)

open(f"{OUT_DIR}/tent.svg", "w").write(svg(False))
open(f"{OUT_DIR}/tent_badge.svg", "w").write(svg(True))
print("WROTE", len(polys), "polygons")

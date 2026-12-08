import os, sys
_dir = os.path.dirname(sys.argv[sys.argv.index("--") + 3])
exec(open(os.path.join(_dir, "island_base.py"), encoding="utf-8").read())
exec(open(os.path.join(_dir, "units_lib.py"), encoding="utf-8").read())
AMP.update({"Meadows": 0.5})
random.seed(5)
RED = PLAYERS["Red"]
THATCH, WALL, HIDE2, STONE2 = "#c9a85a", "#a0825a", "#c2a27a", "#9a958c"


def centre(q, r):
    return W * K * (q + r / 2), -1.5 * K * r


def ground(t, wx, wy):
    return t.h(wx, wy)


def pennant(t, wx, wy, h=0.55):
    z = ground(t, wx, wy)
    limb((t.cx + wx, t.cy + wy, z - 0.02), (t.cx + wx, t.cy + wy, z + h), 0.012, WOOD)
    bm = bmesh.new()
    a = bm.verts.new((t.cx + wx, t.cy + wy, z + h - 0.01))
    b = bm.verts.new((t.cx + wx, t.cy + wy, z + h - 0.15))
    c = bm.verts.new((t.cx + wx + 0.2, t.cy + wy - 0.02, z + h - 0.08))
    bm.faces.new((a, b, c))
    o = link("flag", bm, mat(RED, 0.6))
    o.data.materials[0].use_backface_culling = False


def tent(t, wx, wy, s):
    z = ground(t, wx, wy)
    at = (t.cx + wx, t.cy + wy)
    prism(7, 0.2 * s, 0.0, z - 0.02, z + 0.36 * s, mat(HIDE2, 0.9), at, random.random())
    prism(7, 0.205 * s, 0.13 * s, z + 0.06 * s, z + 0.12 * s, mat(RED, 0.7), at, random.random())
    for k in range(3):
        a = 2 * math.pi * k / 3 + 0.3
        limb((at[0], at[1], z + 0.3 * s), (at[0] + 0.05 * s * math.cos(a), at[1] + 0.05 * s * math.sin(a), z + 0.46 * s), 0.008, WOOD, 4)


def hut(t, wx, wy, s, banded=True):
    z = ground(t, wx, wy)
    at = (t.cx + wx, t.cy + wy)
    prism(10, 0.17 * s, 0.17 * s, z - 0.03, z + 0.15 * s, mat(WALL, 0.9), at)
    prism(10, 0.23 * s, 0.0, z + 0.13 * s, z + 0.42 * s, mat(THATCH, 0.95), at)
    if banded:
        prism(10, 0.12 * s, 0.07 * s, z + 0.26 * s, z + 0.32 * s, mat(RED, 0.7), at)
    bm = bmesh.new()


def longhouse(t, wx, wy, s):
    z = ground(t, wx, wy) - 0.03
    cx, cy = t.cx + wx, t.cy + wy
    L, Wd, H, Rf = 0.42 * s, 0.17 * s, 0.17 * s, 0.38 * s
    bm = bmesh.new()
    v = [bm.verts.new((cx + x, cy + y, z + zz)) for x, y, zz in [(-L, -Wd, 0), (L, -Wd, 0), (L, Wd, 0), (-L, Wd, 0), (-L, -Wd, H), (L, -Wd, H), (L, Wd, H), (-L, Wd, H)]]
    for f in [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (3, 2, 1, 0)]:
        bm.faces.new([v[i] for i in f])
    link("lh_wall", bm, mat(WALL, 0.9))
    bm = bmesh.new()
    e = 0.05 * s
    r = [bm.verts.new((cx + x, cy + y, z + zz)) for x, y, zz in [(-L - e, -Wd - e, H - 0.01), (L + e, -Wd - e, H - 0.01), (L + e, 0, Rf), (-L - e, 0, Rf), (L + e, Wd + e, H - 0.01), (-L - e, Wd + e, H - 0.01)]]
    for f in [(0, 1, 2, 3), (3, 2, 4, 5), (0, 3, 5), (1, 4, 2)]:
        bm.faces.new([r[i] for i in f])
    link("lh_roof", bm, mat(THATCH, 0.95))
    limb((cx - L - e, cy, z + Rf), (cx + L + e, cy, z + Rf), 0.02, RED, 6)


def fire(t, wx, wy, s=1.0):
    z = ground(t, wx, wy)
    at = (t.cx + wx, t.cy + wy)
    for k in range(7):
        a = 2 * math.pi * k / 7
        ball((at[0] + 0.085 * s * math.cos(a), at[1] + 0.085 * s * math.sin(a), z + 0.01), 0.03 * s, STONE2, 0.7, 0.9)
    prism(6, 0.05 * s, 0.0, z, z + 0.13 * s, mat("#e08a2a", 0.4), at, 0.2)
    prism(5, 0.028 * s, 0.0, z, z + 0.08 * s, mat("#f3c74a", 0.4), at, 0.7)


def palisade(t, cx, cy, r, a0, a1, n, h=0.2):
    for k in range(n):
        a = a0 + (a1 - a0) * k / (n - 1)
        wx, wy = cx + r * math.cos(a), cy + r * math.sin(a)
        z = ground(t, wx, wy)
        prism(5, 0.03, 0.022, z - 0.03, z + h * random.uniform(0.9, 1.1), mat(WOOD, 0.9), (t.cx + wx, t.cy + wy), random.random())
        prism(5, 0.022, 0.0, z + h, z + h + 0.05, mat(WOOD, 0.9), (t.cx + wx, t.cy + wy), random.random())


def stone_wall(t, cx, cy, r, a0, a1, n):
    for k in range(n):
        a = a0 + (a1 - a0) * k / (n - 1)
        wx, wy = cx + r * math.cos(a), cy + r * math.sin(a)
        z = ground(t, wx, wy)
        for layer in range(2):
            ball((t.cx + wx + random.uniform(-0.02, 0.02), t.cy + wy + random.uniform(-0.02, 0.02), z + 0.04 + 0.07 * layer), 0.06, STONE2, 0.75, 0.9)


def menhir(t, wx, wy, h):
    z = ground(t, wx, wy)
    o = prism(5, 0.07, 0.045, z - 0.02, z + h, mat("#8a857c", 0.9), (t.cx + wx, t.cy + wy), random.random())


def totem(t, wx, wy):
    z = ground(t, wx, wy)
    at = (t.cx + wx, t.cy + wy)
    prism(6, 0.05, 0.045, z - 0.02, z + 0.5, mat(WOOD, 0.8), at)
    for k, c in enumerate([RED, BONE, RED]):
        prism(6, 0.058, 0.058, z + 0.12 + 0.12 * k, z + 0.17 + 0.12 * k, mat(c, 0.6), at)
    for sgn in (-1, 1):
        limb((at[0], at[1], z + 0.46), (at[0] + sgn * 0.12, at[1], z + 0.52), 0.015, BONE, 4)


def unit_at(t, wx, wy, kind="Human"):
    a = piece(kind, RED)
    a.location = (t.cx + wx, t.cy + wy, ground(t, wx, wy) - 0.005)


def settlement(t):
    tent(t, -0.32, 0.55, 1.0)
    tent(t, 0.3, 0.62, 0.85)
    fire(t, 0.02, 0.48)
    limb((t.cx + 0.48, t.cy + 0.3, ground(t, 0.48, 0.3)), (t.cx + 0.48, t.cy + 0.3, ground(t, 0.48, 0.3) + 0.2), 0.01, WOOD, 4)
    limb((t.cx + 0.68, t.cy + 0.3, ground(t, 0.68, 0.3)), (t.cx + 0.68, t.cy + 0.3, ground(t, 0.68, 0.3) + 0.2), 0.01, WOOD, 4)
    limb((t.cx + 0.48, t.cy + 0.3, ground(t, 0.48, 0.3) + 0.19), (t.cx + 0.68, t.cy + 0.3, ground(t, 0.68, 0.3) + 0.19), 0.01, WOOD, 4)
    for k in range(3):
        o = prism(4, 0.03, 0.03, 0, 0.1, mat("#8e3b2a", 0.7), (t.cx + 0.52 + 0.06 * k, t.cy + 0.3), 0.78)
        o.location.z = ground(t, 0.5, 0.3) + 0.08
    pennant(t, -0.62, 0.3)
    unit_at(t, 0.0, 0.05)


def village(t):
    for wx, wy, s in [(-0.42, 0.62, 1.0), (0.05, 0.85, 0.95), (0.48, 0.6, 1.05), (-0.62, 0.15, 0.85), (0.62, 0.12, 0.8)]:
        hut(t, wx, wy, s)
    fire(t, 0.0, 0.45)
    totem(t, -0.22, 0.32)
    palisade(t, 0.0, 0.35, 0.95, math.radians(15), math.radians(165), 22)
    pennant(t, 0.3, 0.3)
    unit_at(t, 0.0, 0.0)


def city(t):
    longhouse(t, 0.0, 0.78, 1.15)
    for wx, wy, s in [(-0.6, 0.5, 0.95), (0.62, 0.45, 1.0), (-0.75, 0.0, 0.8), (0.78, -0.05, 0.85), (-0.38, 0.1, 0.75), (0.42, 0.12, 0.75)]:
        hut(t, wx, wy, s)
    stone_wall(t, 0.0, 0.3, 1.18, math.radians(8), math.radians(172), 28)
    menhir(t, -0.2, 0.42, 0.32)
    menhir(t, 0.22, 0.42, 0.26)
    fire(t, 0.0, 0.35, 1.2)
    pennant(t, -0.5, 1.0, 0.75)
    pennant(t, 0.5, 1.0, 0.75)
    unit_at(t, 0.0, -0.05)


def animal(t, wx, wy, a, colour):
    z = ground(t, wx, wy)
    cx, cy = t.cx + wx, t.cy + wy
    dx, dy = math.cos(a), math.sin(a)
    body = ball((cx, cy, z + 0.12), 0.08, colour, 0.8, 0.9)
    body.scale = (1.5, 1.0, 0.85)
    body.rotation_euler.z = a
    ball((cx + 0.13 * dx, cy + 0.13 * dy, z + 0.17), 0.045, shift(colour, 0.8), 1.0, 0.9)
    for sx, sy in [(0.07, 0.04), (0.07, -0.04), (-0.07, 0.04), (-0.07, -0.04)]:
        px = cx + sx * dx - sy * dy
        py = cy + sx * dy + sy * dx
        limb((px, py, z), (px, py, z + 0.09), 0.013, "#3a2a1c", 4)
    for sgn in (-1, 1):
        hx = cx + 0.14 * dx - sgn * 0.03 * dy
        hy = cy + 0.14 * dy + sgn * 0.03 * dx
        limb((hx, hy, z + 0.2), (hx - 0.02 * dx - sgn * 0.04 * dy, hy - 0.02 * dy + sgn * 0.04 * dx, z + 0.26), 0.008, BONE, 4)


def pen(t):
    cx, cy, r = 0.0, 0.42, 0.62
    for k in range(18):
        a = 2 * math.pi * k / 18
        wx, wy = cx + r * math.cos(a), cy + 0.75 * r * math.sin(a)
        z = ground(t, wx, wy)
        limb((t.cx + wx, t.cy + wy, z - 0.02), (t.cx + wx, t.cy + wy, z + 0.16), 0.012, WOOD, 4)
        a2 = 2 * math.pi * (k + 1) / 18
        wx2, wy2 = cx + r * math.cos(a2), cy + 0.75 * r * math.sin(a2)
        z2 = ground(t, wx2, wy2)
        for hh in (0.07, 0.14):
            limb((t.cx + wx, t.cy + wy, z + hh), (t.cx + wx2, t.cy + wy2, z2 + hh), 0.008, WOOD, 4)
    for wx, wy, a, c in [(-0.25, 0.45, 0.4, "#7a5a3a"), (0.15, 0.6, 2.6, "#e0d6c2"), (0.25, 0.25, -0.8, "#5a4030"), (-0.1, 0.2, 1.9, "#e0d6c2")]:
        animal(t, wx, wy, a, c)
    pennant(t, 0.62, 0.25)


def field(t):
    for row in range(7):
        wy = 0.05 + row * 0.15
        half = 0.75 - abs(row - 3) * 0.08
        for k in range(int(half * 2 / 0.075)):
            wx = -half + k * 0.075 + random.uniform(-0.01, 0.01)
            z = ground(t, wx, wy)
            limb((t.cx + wx, t.cy + wy, z - 0.01), (t.cx + wx, t.cy + wy, z + 0.17), 0.007, "#b89a3a", 4)
            ball((t.cx + wx, t.cy + wy, z + 0.19), 0.02, "#d9b44a", 1.8, 0.9)
        bm = bmesh.new()
        pts = [(-half - 0.03, wy - 0.05), (half + 0.03, wy - 0.05), (half + 0.03, wy + 0.05), (-half - 0.03, wy + 0.05)]
        vs = [bm.verts.new((t.cx + x, t.cy + y, ground(t, x, y) + 0.004)) for x, y in pts]
        bm.faces.new(vs)
        link("furrow", bm, mat("#7a5a36", 0.95))
    pennant(t, -0.82, 0.35)


HEXES = [
    ((-1, 0), "Settlement", ("Berries", "Health", [(+1, "Health"), (+1, "Food")]), settlement, 0.75),
    ((0, 0), "Village", ("Tubers", "Health", [(+2, "Health")]), village, 1.0),
    ((1, 0), "City", ("Nuts", "Food", [(+3, "Food")]), city, 1.25),
    ((-1, 1), "Domesticated animals", ("Herds", "Food", [(+3, "Food")]), pen, 0.8),
    ((0, 1), "Domesticated grains", ("Grains", "Food", [(+3, "Food")]), field, 0.95),
]
PLAQUE_Y = -0.86
for (q, r), name, (bottom, work, effects), build, clear in HEXES:
    cx, cy = centre(q, r)
    t = Tile(cx, cy, P["meadows"], P["amp"] * AMP["Meadows"])
    CLEARING = (0.0, 0.4, clear)
    KEEP_OUT[:] = plaque_size(effects)
    for x, y in t.scatter(int(30 * P["density"] * 0.6), 0.1, 0.85):
        grass_tuft(t, x, y)
    for x, y in t.scatter(int(22 * P["density"] * 0.6), 0.1, 0.8):
        flower(t, x, y)
    plaque(t, BOTTOM[bottom], WORK[work], effects)
    build(t)
    bpy.ops.object.text_add(location=(cx, cy + (1.75 if r == 0 else -2.35), 1.25 if r == 0 else 0.0), rotation=(math.radians(43) if r == 0 else 0, 0, 0))
    o = bpy.context.object
    o.data.body = name
    o.data.font = FONT
    o.data.align_x = "CENTER"
    o.data.size = 0.28
    o.data.materials.append(mat("#4a3726", 0.9))

for o in scene.objects:
    if o.type == "MESH":
        for p in o.data.polygons:
            p.use_smooth = False

world = bpy.data.worlds.new("w")
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (*lin(P["world"]), 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.85
bpy.ops.object.light_add(type="SUN", rotation=tuple(math.radians(a) for a in P["sun_rot"]))
sun = bpy.context.object.data
sun.energy = P["sun"]
sun.angle = math.radians(6)
sun.color = P["sun_color"]
bpy.ops.object.camera_add(location=(0, -1.1 - 10.6, 9.85), rotation=(math.radians(47), 0, 0))
cam = bpy.context.object
cam.data.lens = 35
scene.camera = cam
for engine in ("BLENDER_EEVEE", "BLENDER_EEVEE_NEXT"):
    try:
        scene.render.engine = engine
        break
    except TypeError:
        continue
scene.render.resolution_x = 3840
scene.render.resolution_y = 2160
scene.render.filepath = OUT
scene.view_settings.view_transform = "Standard"
bpy.ops.render.render(write_still=True)

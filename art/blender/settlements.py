import os, sys
_dir = os.path.dirname(sys.argv[sys.argv.index("--") + 3])
exec(open(os.path.join(_dir, "island_base.py"), encoding="utf-8").read())
exec(open(os.path.join(_dir, "units_lib.py"), encoding="utf-8").read())
AMP.update({"Meadows": 0.5})
random.seed(5)
RED = PLAYERS["Red"]
exec(open(os.path.join(_dir, "settlements_lib.py"), encoding="utf-8").read())


def centre(q, r):
    return W * K * (q + r / 2), -1.5 * K * r


def unit_at(t, wx, wy, kind="Human"):
    a = piece(kind, RED)
    a.location = (t.cx + wx, t.cy + wy, ground(t, wx, wy) - 0.005)


def settlement(t):
    tent(t, -0.32, 0.55, 1.0)
    tent(t, 0.3, 0.62, 0.85)
    fire(t, 0.02, 0.48)
    drying_rack(t, 0.48, 0.3)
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


def pen(t):
    fence(t, 0.0, 0.42, 0.62, 18)
    for wx, wy, a, c in [(-0.25, 0.45, 0.4, "#7a5a3a"), (0.15, 0.6, 2.6, "#e0d6c2"), (0.25, 0.25, -0.8, "#5a4030"), (-0.1, 0.2, 1.9, "#e0d6c2")]:
        animal(t, wx, wy, a, c)
    pennant(t, 0.62, 0.25)


def field(t):
    for row in range(7):
        grain_row(t, 0.05 + row * 0.15, 0.75 - abs(row - 3) * 0.08)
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

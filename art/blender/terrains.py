import os, sys
_dir = os.path.dirname(sys.argv[sys.argv.index("--") + 3])
exec(open(os.path.join(_dir, "island_base.py"), encoding="utf-8").read())
exec(open(os.path.join(_dir, "units_lib.py"), encoding="utf-8").read())
exec(open(os.path.join(_dir, "terrain_lib.py"), encoding="utf-8").read())
random.seed(21)
CLEARING = (0.0, 0.3, 0.0)
BIG = 1.35
P.update(shrublands="#a39a48", tundra="#6e6656", jungle="#357524", jungle_leaf="#3f9a2e", palm="#4f9a38", palm_dark="#2f6e24", bark="#6a5236")
AMP.update({"Meadows": 0.5, "Taiga": 0.8, "Tundra": 0.7, "Jungle": 0.8, "Mountain Belt": 1.2})


def leaf3d(base, yaw, length, width, droop, colour, pitch=0.35, n=8):
    bm = bmesh.new()
    left, right = [], []
    for i in range(n + 1):
        u = i / n
        w = width * math.sin(math.pi * u) ** 0.8
        along = length * u
        z = along * math.sin(pitch) - droop * u * u
        horiz = along * math.cos(pitch)
        for side, store in ((1, right), (-1, left)):
            lx = horiz * math.cos(yaw) - side * w * math.sin(yaw)
            ly = horiz * math.sin(yaw) + side * w * math.cos(yaw)
            store.append(bm.verts.new((base[0] + lx, base[1] + ly, base[2] + z + 0.01 * (1 - abs(side)))))
    for i in range(n):
        bm.faces.new((right[i], right[i + 1], left[i + 1], left[i]))
    o = link("leaf", bm, mat(colour, 0.6))
    o.data.materials[0].use_backface_culling = False
    return o


def palm(t, x, y, h):
    (px, py), z = t.at(x, y)
    lean = random.uniform(0, 2 * math.pi)
    bend = 0.12 * h
    pts = [(px + bend * (k / 5) ** 1.6 * math.cos(lean), py + bend * (k / 5) ** 1.6 * math.sin(lean), z + 0.95 * h * k / 5) for k in range(6)]
    for a, b in zip(pts, pts[1:]):
        limb(a, b, 0.028 * h, P["bark"], 6)
    top = pts[-1]
    for k in range(7):
        yaw = 2 * math.pi * k / 7 + random.uniform(-0.2, 0.2)
        leaf3d(top, yaw, 0.42 * h, 0.07 * h, 0.3 * h, P["palm"] if k % 2 else P["palm_dark"])
    ball((top[0], top[1], top[2] - 0.03), 0.04 * h, "#6b4a2a", 1.0, 0.6)


def emergent(t, x, y, h):
    (px, py), z = t.at(x, y)
    limb((px, py, z - 0.02), (px, py, z + 1.05 * h), 0.032 * h, "#8a7a5e", 6)
    for k, (r, dz) in enumerate([(0.34, 1.05), (0.24, 1.16)]):
        o = ball((px + 0.03 * k, py, z + dz * h), r * h, P["jungle_leaf"] if k else "#2e7a26", 0.32, 0.8)
    for s in (-1, 1):
        limb((px, py, z + 0.75 * h), (px + s * 0.14 * h, py + 0.04, z + 0.95 * h), 0.016 * h, "#8a7a5e", 4)


def big_leaf_plant(t, x, y, s):
    (px, py), z = t.at(x, y)
    for k in range(5):
        yaw = 2 * math.pi * k / 5 + random.uniform(-0.3, 0.3)
        leaf3d((px, py, z + 0.02), yaw, 0.26 * s, 0.09 * s, 0.12 * s, random.choice(["#4fae3c", "#3f9a2e", "#62b84a"]), 0.9)


def vine_tree(t, x, y, h):
    (px, py), z = t.at(x, y)
    limb((px, py, z - 0.02), (px, py, z + 0.55 * h), 0.04 * h, "#5a4a32", 6)
    ball((px, py, z + 0.62 * h), 0.2 * h, "#2e7a26", 0.75, 0.8)
    for k in range(4):
        a = random.uniform(0, 2 * math.pi)
        sx, sy = px + 0.16 * h * math.cos(a), py + 0.16 * h * math.sin(a)
        limb((sx, sy, z + 0.6 * h), (sx, sy, z + 0.25 * h), 0.008, "#3a6a24", 4)


def jungle(t):
    for x, y in t.scatter(5, 0.0, 0.8):
        emergent(t, x, y, random.uniform(0.95, 1.15))
    for x, y in t.scatter(7, 0.0, 0.85):
        palm(t, x, y, random.uniform(0.8, 1.05))
    for x, y in t.scatter(5, 0.0, 0.85):
        vine_tree(t, x, y, random.uniform(0.8, 1.0))
    for x, y in t.scatter(16, 0.0, 0.9):
        big_leaf_plant(t, x, y, random.uniform(0.8, 1.3))


def wetlands(t):
    spots = t.scatter(14, 0.05, 0.82, [(0, 0, 0.0)])
    kept = []
    for x, y in spots:
        if all((x - a) ** 2 + (y - b) ** 2 > 0.05 for a, b in kept):
            kept.append((x, y))
            pond(t, x, y, random.uniform(0.16, 0.27))
    for x, y in t.scatter(int(9 * P["density"] / K), 0.05, 0.9, [(x, y, 0.15) for x, y in kept]):
        grass_tuft(t, x, y, 1.1)


def shrublands(t):
    for x, y in t.scatter(int(13 * P["density"] / K), 0.05, 0.88):
        (px, py), z = t.at(x, y)
        s = random.uniform(0.8, 1.4)
        blob((px, py), z + 0.04 * s, 0.1 * s, mat(random.choice(["#5f7a35", "#6b8a3a", "#56702f"])), 0.55, 0.18)
    for x, y in t.scatter(6, 0.15, 0.8):
        leafy_greens(t, x, y, 1.2)
    for x, y in t.scatter(int(16 * P["density"] / K), 0.05, 0.88):
        grass_tuft(t, x, y, 0.85)


class TundraTile(Tile):
    def surface(self, ground):
        HillTile.surface(self, ground)
        o = [ob for ob in scene.objects if ob.name.startswith("surface")][-1]
        o.data.materials.append(mat(P["snow"], 0.6))
        o.data.materials.append(mat("#cfd3d2", 0.7))
        for poly in o.data.polygons:
            c = poly.center
            n = noise.noise(Vector((c.x * 0.95, c.y * 0.95, 13.0))) + 0.35 * noise.noise(Vector((c.x * 3.5, c.y * 3.5, 4.0)))
            if n > 0.28:
                poly.material_index = 3
            elif n > 0.18:
                poly.material_index = 4


def tundra(t):
    for x, y in t.scatter(8, 0.1, 0.85):
        rock(t, x, y, random.uniform(0.05, 0.11))
    for x, y in t.scatter(10, 0.1, 0.85):
        (px, py), z = t.at(x, y)
        blob((px, py), z + 0.02, 0.06, mat(random.choice(["#6f6a3e", "#7a5a45", "#5d6440"])), 0.45, 0.2)
    for x, y in t.scatter(12, 0.1, 0.85):
        grass_tuft(t, x, y, 0.55)


PROPS.update({"Jungle": jungle, "Wetlands": wetlands, "Shrublands": shrublands, "Tundra": tundra, "Meadows": meadows,
              "Taiga": lambda t: land_props(t, "Taiga"), "Mountain Belt": mountain_belt_props})
GROUND = {"Mountain Belt": "mountain_belt"}
TERRAINS = [
    ("Forest", ("Mushrooms", "Food", [(+3, "Food")])),
    ("Jungle", ("Tubers", "Food", [(+3, "Food")])),
    ("Meadows", ("Berries", "Health", [(+1, "Health"), (+1, "Food")])),
    ("Shrublands", ("Leafy Greens", "Morale", [(+1, "Morale"), (-1, "Culture")])),
    ("Wetlands", ("Legumes", "Food", [(+3, "Food")])),
    ("Highlands", ("Tubers", "Culture", [(+1, "Culture")])),
    ("Taiga", ("Mushrooms", "Health", [(+1, "Health"), (+1, "Food")])),
    ("Tundra", ("Berries", "Food", [(+3, "Food")])),
    ("Mountain Belt", None),
    ("Sea", None),
]
GAP_X, GAP_Y = W * K + 1.1, 2 * K + 2.0
for i, (land, data) in enumerate(TERRAINS):
    col, row = i % 5, i // 5
    cx, cy = (col - 2) * GAP_X, -row * GAP_Y
    if land == "Sea":
        rot = math.radians(30)
        prism(6, R * 0.985, R * 0.985, 0, TOP - 0.12, mat(P["side"]), (cx, cy), rot)
        prism(6, R * 0.985, R * 0.985, TOP - 0.12, TOP - 0.095, mat(P["water"], 0.12), (cx, cy), rot)
        water_surface(cx, cy)
    else:
        cls = HillTile if land == "Highlands" else TundraTile if land == "Tundra" else Tile
        t = cls(cx, cy, P[GROUND.get(land, land.lower())], P["amp"] * AMP[land])
        PLAQUE_Y = -0.6
        if data:
            bottom, work, effects = data
            hw0, hh0 = plaque_size(effects)
            KEEP_OUT[:] = [hw0 * BIG, hh0 * BIG]
        else:
            KEEP_OUT[:] = [0, 0]
        PROPS[land](t)
        if data:
            scaled_plaque(t, BOTTOM[bottom], WORK[work], effects, BIG)
    bpy.ops.object.text_add(location=(cx, cy - K - 0.75, 0.0))
    o = bpy.context.object
    o.data.body = land
    o.data.font = FONT
    o.data.align_x = "CENTER"
    o.data.size = 0.42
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
bpy.ops.object.camera_add(location=(0, -GAP_Y / 2 - 1.2 - 17.5, 16.3), rotation=(math.radians(47), 0, 0))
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

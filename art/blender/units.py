import os, sys
exec(open(os.path.join(os.path.dirname(sys.argv[sys.argv.index("--") + 3]), "base.py"), encoding="utf-8").read())
from mathutils import Quaternion

SKIN, HAIR, WOOD, STONE, LEATHER, HIDE, BONE = "#c08a5e", "#2e2118", "#6e4c2c", "#8d8a84", "#4a3322", "#b89a6a", "#e8dcc2"
PLAYERS = {"Red": "#b5432f", "Blue": "#3b6fb0", "Purple": "#7a4f9e", "White": "#e6e0d2"}
FONT = bpy.data.fonts.load("C:/Windows/Fonts/bahnschrift.ttf")


def limb(p0, p1, r, colour, sides=6):
    p0, p1 = Vector(p0), Vector(p1)
    d = p1 - p0
    bpy.ops.mesh.primitive_cylinder_add(vertices=sides, radius=r, depth=d.length, location=(p0 + p1) / 2)
    o = bpy.context.object
    o.rotation_mode = "QUATERNION"
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    o.data.materials.append(mat(colour, 0.7))
    return o


def ball(at, r, colour, squash=1.0, rough=0.7):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=r, location=at)
    o = bpy.context.object
    o.scale.z = squash
    o.data.materials.append(mat(colour, rough))
    return o


def disc(at, r, thick, normal, colour, sides=16):
    bpy.ops.mesh.primitive_cylinder_add(vertices=sides, radius=r, depth=thick, location=at)
    o = bpy.context.object
    o.rotation_mode = "QUATERNION"
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(Vector(normal).normalized())
    o.data.materials.append(mat(colour, 0.7))
    return o


def figure(kind, colour, sitting=False, with_base=True, weapon="club"):
    before = set(scene.objects)
    dark = shift(colour, 0.6)
    if with_base:
        prism(24, 0.17, 0.165, 0, 0.04, mat(dark, 0.5), (0, 0))
        prism(24, 0.15, 0.15, 0.04, 0.046, mat(colour, 0.5), (0, 0))
    dz = -0.11 if sitting else 0.0
    if sitting:
        ball((0, 0.03, 0.08), 0.085, STONE, 0.6, 0.9)
        for s in (-1, 1):
            limb((s * 0.04, 0.0, 0.1), (s * 0.045, -0.13, 0.11), 0.028, LEATHER)
            limb((s * 0.045, -0.13, 0.11), (s * 0.045, -0.15, 0.05), 0.024, LEATHER)
    else:
        for s in (-1, 1):
            limb((s * 0.035, 0, 0.046), (s * 0.035, 0, 0.2), 0.026, LEATHER)
    broad = 1.12 if kind not in ("Human", "Person") else 1.0
    prism(8, 0.088 * broad, 0.066 * broad, 0.17 + dz, 0.36 + dz, mat(colour, 0.6), (0, 0), 0.2)
    prism(8, 0.091 * broad, 0.089 * broad, 0.2 + dz, 0.215 + dz, mat(LEATHER, 0.6), (0, 0), 0.2)
    hand_r = (0.105 * broad, -0.03, 0.22 + dz)
    hand_l = (-0.105 * broad, -0.03, 0.22 + dz)
    if kind == "Human" and not sitting:
        hand_r, hand_l = (0.07, -0.1, 0.23), (-0.07, -0.1, 0.23)
    if sitting:
        hand_r, hand_l = (0.06, -0.11, 0.14), (-0.06, -0.11, 0.14)
    limb((0.07 * broad, 0, 0.34 + dz), hand_r, 0.022, SKIN)
    limb((-0.07 * broad, 0, 0.34 + dz), hand_l, 0.022, SKIN)
    head = 0.42 + dz
    ball((0, 0, head), 0.056, SKIN)
    ball((0, 0.012, head + 0.018), 0.058, HAIR, 0.75)
    if kind == "Human":
        bz = 0.19 + dz if not sitting else 0.14
        by = -0.1 if not sitting else -0.14
        prism(10, 0.058, 0.08, bz - 0.065, bz + 0.03, mat("#c49c56", 0.8), (0, by))
        prism(10, 0.064, 0.064, bz - 0.072, bz - 0.055, mat("#7a5732", 0.8), (0, by))
        bpy.ops.mesh.primitive_torus_add(major_segments=10, minor_segments=6, major_radius=0.08, minor_radius=0.011, location=(0, by, bz + 0.03))
        bpy.context.object.data.materials.append(mat("#6a4a2a", 0.8))
        for k in range(10):
            ang = 2 * math.pi * (k + 0.5) / 10
            limb((0.06 * math.cos(ang), by + 0.06 * math.sin(ang), bz - 0.06), (0.082 * math.cos(ang), by + 0.082 * math.sin(ang), bz + 0.025), 0.005, "#9a7442", 4)
        prism(10, 0.072, 0.072, bz - 0.022, bz - 0.012, mat("#9a7442", 0.8), (0, by))
        for k in range(4):
            ball((random.uniform(-0.035, 0.035), by + random.uniform(-0.03, 0.03), bz + 0.045), 0.026, random.choice(["#8e1e2c", "#b07a3e", "#c4472b"]))
    if kind in ("Warrior", "Leader"):
        for s in (-1, 1):
            ball((s * 0.06 * broad, 0.0, 0.35 + dz), 0.05, "#7d6a55", 0.6, 0.95)
    if kind == "Warrior":
        hz = 0.22 + dz if not sitting else 0.14
        grip = (0.11 * broad, -0.04, hz)
        if sitting:
            grip = (0.07, -0.12, hz)
        head = (grip[0] + 0.07, grip[1] - 0.05, grip[2] + 0.3)
        limb(grip, head, 0.017, WOOD)
        limb((grip[0] - 0.012, grip[1] + 0.008, grip[2] - 0.05), grip, 0.019, WOOD)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.055, location=head)
        club = bpy.context.object
        for v in club.data.vertices:
            v.co *= random.uniform(0.85, 1.15)
        club.scale = (0.9, 0.85, 1.35)
        club.rotation_euler = (0.2, -0.35, 0.3)
        club.data.materials.append(mat("#7d786f", 0.85))
        if weapon == "axe":
            club.scale = (0.32, 1.25, 0.95)
            club.rotation_euler = (0.0, -0.22, 0.0)
            club.location = (head[0] + 0.005, head[1] - 0.045, head[2] - 0.01)
            club.data.materials[0] = mat("#4f4b45", 0.35)
        limb((head[0] - 0.028, head[1] + 0.02, head[2] - 0.035), (head[0] - 0.028, head[1] + 0.02, head[2] + 0.035), 0.022, LEATHER, 6)
        for k in range(3):
            ball((-0.055 + 0.055 * k, -0.075, 0.3 + dz), 0.012, "#e8dcc2", 1.0, 0.6)
    if kind == "Leader":
        cape = prism(8, 0.11, 0.06, 0.12 + dz, 0.36 + dz, mat(dark, 0.7), (0, 0.035), 0.2)
        cape.scale.y = 0.7
        for k, a in enumerate((-35, -17, 0, 17, 35)):
            r = math.radians(a)
            tip = (0.13 * math.sin(r), 0.03, head + 0.16 * math.cos(r) + 0.02)
            limb((0, 0.02, head + 0.03), tip, 0.014, BONE if k % 2 == 0 else colour, 4)
        top = 0.8 + dz * 0.3
        limb((0.13, -0.03, 0.05), (0.13, -0.03, top), 0.013, WOOD)
        prism(4, 0.03, 0.0, top - 0.01, top + 0.11, mat("#5f5a52", 0.4), (0.13, -0.03), 0.6)
        limb((0.13, -0.03, top - 0.04), (0.13, -0.03, top), 0.018, LEATHER, 6)
        for k, c in enumerate([BONE, colour]):
            limb((0.13, -0.03, top - 0.03), (0.16 + 0.025 * k, -0.04, top - 0.14 - 0.02 * k), 0.009, c, 4)
    objs = [o for o in scene.objects if o not in before]
    anchor = bpy.data.objects.new("unit", None)
    scene.collection.objects.link(anchor)
    for o in objs:
        o.parent = anchor
    if kind == "Leader":
        anchor.scale = (1.1, 1.1, 1.1)
    return anchor


GROUPS = {
    "Human": (0.17, [("Human", 0.0, 0.0, 0.0, None)]),
    "Warrior": (0.27, [("Warrior", -0.11, 0.05, 0.25, "club"), ("Warrior", 0.11, -0.05, -0.2, "axe")]),
    "Leader": (0.31, [("Leader", 0.0, -0.09, 0.0, None), ("Warrior", -0.17, 0.1, 0.3, "club"), ("Person", 0.17, 0.1, -0.3, None)]),
}


def piece(kind, colour, sitting=False):
    radius, members = GROUPS[kind]
    before = set(scene.objects)
    dark = shift(colour, 0.6)
    parts = [o for o in scene.objects if o not in before]
    group = bpy.data.objects.new("piece", None)
    scene.collection.objects.link(group)
    for o in parts:
        o.parent = group
    for member, x, y, turn, weapon in members:
        f = figure(member, colour, sitting, with_base=False, weapon=weapon)
        f.parent = group
        f.location = (x, y, -0.046 if not sitting else -0.03)
        f.rotation_euler = (0, 0, turn)
    return group


def place(anchor, x, y):
    anchor.location = (x, y, 0)


def caption(body, x, y, size=0.075):
    bpy.ops.object.text_add(location=(x, y, 0.001))
    o = bpy.context.object
    o.data.body = body
    o.data.font = FONT
    o.data.align_x = "CENTER"
    o.data.align_y = "CENTER"
    o.data.size = size
    o.data.materials.append(mat("#2e2416", 0.9))


random.seed(3)
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
bpy.context.object.data.materials.append(mat("#7f9446", 0.95))

KINDS = ["Human", "Warrior", "Leader"]
for i, kind in enumerate(KINDS):
    x = (i - 1) * 0.9
    place(piece(kind, PLAYERS["Red"]), x, 0.55)
    caption(kind, x, 0.17)
    place(piece(kind, PLAYERS["Red"], sitting=True), x, -0.55)
    caption(kind + " (tapped)", x, -0.93)
for i, (name, colour) in enumerate(PLAYERS.items()):
    x = (i - 1.5) * 0.68
    place(piece("Warrior", colour), x, 1.95)
    caption(name, x, 1.58, 0.09)

for o in scene.objects:
    if o.type == "MESH":
        for p in o.data.polygons:
            p.use_smooth = False

world = bpy.data.worlds.new("w")
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (*lin(P["world"]), 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.7
bpy.ops.object.light_add(type="SUN", rotation=(math.radians(38), math.radians(12), math.radians(-40)))
sun = bpy.context.object.data
sun.energy = 3.0
sun.angle = math.radians(6)
sun.color = P["sun_color"]
bpy.ops.object.camera_add(location=(0, 0.6 - 4.7, 4.4), rotation=(math.radians(47), 0, 0))
cam = bpy.context.object
cam.data.lens = 35
scene.camera = cam
for engine in ("BLENDER_EEVEE", "BLENDER_EEVEE_NEXT"):
    try:
        scene.render.engine = engine
        break
    except TypeError:
        continue
scene.render.resolution_x = 3000
scene.render.resolution_y = 2000
scene.render.filepath = OUT
scene.view_settings.view_transform = "Standard"
bpy.ops.render.render(write_still=True)

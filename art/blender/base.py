import bpy, bmesh, math, random, sys
from mathutils import Vector, noise

ARGS = sys.argv[sys.argv.index("--") + 1:]
VARIANT, OUT, MODE = "warm", *(ARGS + ["", ""])[:2]
STYLE = "earthy"
random.seed(11)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
R = 1.0
W = math.sqrt(3) * R
TOP = 0.22

BASE = dict(meadows="#8a9a55", tundra="#8d8b70", highlands="#8b8550", hill="#7c7746", forest="#4b6a33", side="#6d655a",
            soil="#4f3d2c", leaf="#4a6b2f", trunk="#4a3524", snow="#e6e8e6", rock="#7a756c", berry="#8e1e2c", berry2="#c0702a",
            cap="#8a5a35", stem="#d8ccb0", greens="#557f35", flowers=["#d9c25a", "#e9e3d0", "#b07a95"],
            heather="#7a5a85", fruit="#b8402e", fruit2="#c98a3a", shrub="#4e5a35", grass="#6f7f40",
            world="#bdb3a3", sun=3.6, sun_color=(1.0, 0.9, 0.78), sun_rot=(62, 20, -60), amp=0.07,
            side_kind="strata", patch=0.06, grass_h=1.0, density=1.0, pebbles=0, logs=False)
VARIANTS = {
    "refined": dict(),
    "warm": dict(meadows="#9a9a4f", tundra="#9b8f6c", highlands="#a08a4a", hill="#8d7840", forest="#5a6e2f",
                 leaf="#5e7a2c", grass="#8a8a3c", shrub="#5d5f30", side="#7a6550", soil="#5a3f26",
                 world="#c9b48f", sun=4.2, sun_color=(1.0, 0.78, 0.55), sun_rot=(70, 10, -75), patch=0.12, grass_h=1.5,
                 density=1.3),
    "rugged": dict(meadows="#7a8a55", tundra="#7f8170", highlands="#7a7650", hill="#6b6847", forest="#3f5b33",
                   leaf="#3d5c30", grass="#5f6f40", shrub="#44513a", side="#66625c", rock="#727069",
                   world="#a9adab", sun=3.4, sun_color=(0.95, 0.95, 1.0), sun_rot=(55, 25, -45), amp=0.13,
                   side_kind="rocky", patch=0.08, density=1.5, pebbles=14, logs=True),
}
P = {**BASE, **VARIANTS[VARIANT]}
MATS = {}


def lin(h):
    h = h.lstrip("#")
    return tuple((int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4))


def shift(hexcode, k):
    h = hexcode.lstrip("#")
    return "#" + "".join(f"{max(0, min(255, int(int(h[i:i + 2], 16) * k))):02x}" for i in (0, 2, 4))


def mat(hexcode, rough=0.9):
    key = (hexcode, rough)
    if key not in MATS:
        m = bpy.data.materials.new(hexcode)
        m.use_nodes = True
        b = m.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value = (*lin(hexcode), 1)
        b.inputs["Roughness"].default_value = rough
        MATS[key] = m
    return MATS[key]


def link(name, bm, material):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    o.data.materials.append(material)
    scene.collection.objects.link(o)
    return o


def prism(sides, rb, rt, z0, z1, material, at, rot=0.0):
    bm = bmesh.new()
    bot = [bm.verts.new((at[0] + rb * math.cos(rot + 2 * math.pi * i / sides), at[1] + rb * math.sin(rot + 2 * math.pi * i / sides), z0)) for i in range(sides)]
    bm.faces.new(list(reversed(bot)))
    if rt > 0:
        top = [bm.verts.new((at[0] + rt * math.cos(rot + 2 * math.pi * i / sides), at[1] + rt * math.sin(rot + 2 * math.pi * i / sides), z1)) for i in range(sides)]
        bm.faces.new(top)
        for i in range(sides):
            j = (i + 1) % sides
            bm.faces.new((bot[i], bot[j], top[j], top[i]))
    else:
        apex = bm.verts.new((at[0], at[1], z1))
        for i in range(sides):
            bm.faces.new((bot[i], bot[(i + 1) % sides], apex))
    return link("prism", bm, material)


def blob(at, z, size, material, squash=1.0, jitter=0.15, subdiv=1):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=subdiv, radius=size, location=(at[0], at[1], z))
    o = bpy.context.object
    for v in o.data.vertices:
        v.co *= random.uniform(1 - jitter, 1 + jitter)
    o.scale.z = squash
    o.data.materials.append(material)
    return o


class Tile:
    def __init__(self, cx, cy, ground, amp):
        self.cx, self.cy, self.amp = cx, cy, amp
        self.seed = random.uniform(0, 100)
        self.sides()
        self.surface(ground)

    def sides(self):
        rot = math.radians(30)
        if P["side_kind"] == "strata":
            prism(6, R * 0.985, R * 0.985, 0, TOP * 0.55, mat(P["side"]), (self.cx, self.cy), rot)
            prism(6, R * 0.985, R * 0.985, TOP * 0.55, TOP - 0.006, mat(P["soil"]), (self.cx, self.cy), rot)
            return
        corners = [(R * 0.985 * math.cos(rot + i * math.pi / 3), R * 0.985 * math.sin(rot + i * math.pi / 3)) for i in range(6)]
        rim = []
        for i in range(6):
            (ax, ay), (bx, by) = corners[i], corners[(i + 1) % 6]
            for k in range(5):
                rim.append((ax + (bx - ax) * k / 5, ay + (by - ay) * k / 5))
        bm = bmesh.new()
        rings = []
        for scale, z, jit in [(0.9, 0.0, 0.04), (1.0, TOP * 0.5, 0.035), (1.0, TOP - 0.006, 0.0)]:
            rings.append([bm.verts.new((self.cx + x * scale * random.uniform(1 - jit, 1 + jit), self.cy + y * scale * random.uniform(1 - jit, 1 + jit), z + random.uniform(-jit, jit) * 0.5 * (z > 0 and jit > 0))) for x, y in rim])
        bm.faces.new(list(reversed(rings[0])))
        n = len(rim)
        for lo, hi in zip(rings, rings[1:]):
            for i in range(n):
                j = (i + 1) % n
                bm.faces.new((lo[i], lo[j], hi[j], hi[i]))
        link("prism", bm, mat(P["side"]))

    def falloff(self, x, y):
        d = max(abs(x * math.cos(a) + y * math.sin(a)) for a in (0, math.pi / 3, 2 * math.pi / 3)) / (R * 0.866)
        return max(0.0, min(1.0, (1 - d) / 0.3))

    def h(self, x, y):
        n = noise.noise(Vector((x * 2.2, y * 2.2, self.seed)))
        return TOP + self.amp * max(0.0, n + 0.35) * self.falloff(x, y)

    def surface(self, ground):
        bm = bmesh.new()
        c = bm.verts.new((0, 0, 0))
        ring = [bm.verts.new((R * 0.985 * math.cos(math.radians(30 + 60 * i)), R * 0.985 * math.sin(math.radians(30 + 60 * i)), 0)) for i in range(6)]
        for i in range(6):
            bm.faces.new((c, ring[i], ring[(i + 1) % 6]))
        bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=9, use_grid_fill=True)
        for v in bm.verts:
            v.co.z = self.h(v.co.x, v.co.y)
            v.co.x += self.cx
            v.co.y += self.cy
        o = link("surface", bm, mat(ground))
        for shade in (1 - P["patch"], 1 + P["patch"]):
            o.data.materials.append(mat(shift(ground, shade)))
        for poly in o.data.polygons:
            c = poly.center
            n = noise.noise(Vector((c.x * 3.1, c.y * 3.1, self.seed + 5)))
            poly.material_index = 1 if n < -0.15 else 2 if n > 0.2 else 0

    def at(self, x, y):
        return (self.cx + x, self.cy + y), self.h(x, y)

    def scatter(self, count, rmin, rmax, avoid=()):
        spots = []
        while len(spots) < count:
            a = random.uniform(0, 2 * math.pi)
            r = random.uniform(rmin, rmax)
            x, y = r * math.cos(a), r * math.sin(a)
            if self.falloff(x, y) <= 0.05 and STYLE != "earthy" and r > 0.8:
                continue
            if any((x - ax) ** 2 + (y - ay) ** 2 < ar ** 2 for ax, ay, ar in avoid):
                continue
            spots.append((x, y))
        return spots


def grass_tuft(t, x, y, s=1.0):
    (px, py), z = t.at(x, y)
    for i in range(3):
        a = random.uniform(0, 2 * math.pi)
        o = prism(3, 0.018 * s, 0, z - 0.01, z + random.uniform(0.07, 0.12) * s * P["grass_h"], mat(P["grass"]), (px + 0.015 * math.cos(a), py + 0.015 * math.sin(a)))


def flower(t, x, y):
    (px, py), z = t.at(x, y)
    prism(4, 0.006, 0.006, z, z + 0.06, mat(P["grass"]), (px, py))
    blob((px, py), z + 0.07, 0.022, mat(random.choice(P["flowers"])), 0.7, 0.05)


def leafy_greens(t, x, y, s=1.0):
    (px, py), z = t.at(x, y)
    m = mat(P["greens"])
    for i in range(7):
        a = 2 * math.pi * i / 7 + random.uniform(-0.2, 0.2)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=6, ring_count=4, radius=1,
                                             location=(px + 0.06 * s * math.cos(a), py + 0.06 * s * math.sin(a), z + 0.035 * s),
                                             rotation=(0, math.radians(-35), a), scale=(0.075 * s, 0.035 * s, 0.012 * s))
        bpy.context.object.data.materials.append(m)
    blob((px, py), z + 0.04 * s, 0.035 * s, mat(P["greens"], 0.7), 0.9, 0.1)


def tree(t, x, y, h, fruit=None):
    (px, py), z = t.at(x, y)
    prism(5, 0.04 * h, 0.03 * h, z - 0.02, z + 0.36 * h, mat(P["trunk"]), (px, py))
    canopy_z = z + 0.5 * h
    blob((px, py), canopy_z, 0.18 * h, mat(P["leaf"]), 1.1)
    if STYLE == "earthy":
        blob((px + 0.08 * h, py), canopy_z + 0.06 * h, 0.12 * h, mat(P["leaf"]), 1.0)
    if fruit:
        for i in range(14):
            a = random.uniform(-2.2, 0.6)
            e = random.uniform(-0.5, 0.6)
            r = 0.18 * h * 1.02
            blob((px + r * math.cos(a) * math.cos(e), py + r * math.sin(a) * math.cos(e)), canopy_z + r * 1.1 * math.sin(e), 0.036 * h, mat(random.choice(fruit), 0.5), 1.0, 0.02, 1)


def rock(t, x, y, s):
    (px, py), z = t.at(x, y)
    blob((px, py), z + s * 0.3, s, mat(P["rock"]), 0.65, 0.2)


def bush(t, x, y, s, berries):
    (px, py), z = t.at(x, y)
    blob((px, py), z + 0.05 * s, 0.11 * s, mat(P["shrub"]), 0.6, 0.15)
    for i in range(9):
        a = random.uniform(0, 2 * math.pi)
        e = random.uniform(0.1, 0.9)
        blob((px + 0.11 * s * math.cos(a) * math.cos(e), py + 0.11 * s * math.sin(a) * math.cos(e)), z + 0.05 * s + 0.066 * s * math.sin(e) + 0.01,
             0.02 * s, mat(random.choice(berries), 0.4), 1.0, 0.02, 1)


def mushroom(t, x, y, s):
    (px, py), z = t.at(x, y)
    prism(6, 0.028 * s, 0.022 * s, z - 0.01, z + 0.08 * s, mat(P["stem"]), (px, py))
    bpy.ops.mesh.primitive_uv_sphere_add(segments=8, ring_count=4, radius=0.065 * s, location=(px, py, z + 0.075 * s))
    o = bpy.context.object
    o.scale.z = 0.7
    o.data.materials.append(mat(P["cap"]))


def snow_patch(t, x, y, s):
    (px, py), z = t.at(x, y)
    o = prism(7, 0.16 * s, 0.14 * s, z - 0.02, z + 0.012, mat(P["snow"]), (px, py), random.random())
    for v in o.data.vertices:
        v.co.x = px + (v.co.x - px) * random.uniform(0.7, 1.2)
        v.co.y = py + (v.co.y - py) * random.uniform(0.7, 1.2)


def shrub(t, x, y, s):
    (px, py), z = t.at(x, y)
    blob((px, py), z + 0.04 * s, 0.1 * s, mat(P["shrub"]), 0.55, 0.18)


FRONT = [(-0.3, -0.55, 0.26), (0.3, -0.55, 0.26)]


def meadows(t):
    for x, y in t.scatter(int(30 * P["density"]), 0.1, 0.85, FRONT):
        grass_tuft(t, x, y)
    for x, y in t.scatter(int(22 * P["density"]), 0.1, 0.8, FRONT):
        flower(t, x, y)


def tundra(t):
    for x, y, s in [(0.3, 0.3, 1.2), (-0.35, 0.35, 0.9), (0.5, -0.1, 0.8), (-0.55, -0.15, 0.7), (0.0, 0.0, 0.6)]:
        snow_patch(t, x, y, s)
    for x, y, s in [(-0.15, 0.2, 0.7), (0.2, -0.15, 0.6), (0.05, 0.6, 0.5)]:
        shrub(t, x, y, s)
    for x, y, s in [(0.15, 0.05, 0.09), (-0.05, 0.55, 0.06), (0.55, 0.3, 0.05), (-0.4, 0.05, 0.06)]:
        rock(t, x, y, s)
    for x, y in t.scatter(int(10 * P["density"]), 0.2, 0.8, FRONT + [(0.3, 0.3, 0.25)]):
        grass_tuft(t, x, y, 0.6)


def highlands(t):
    for x, y, s in [(0.4, 0.1, 0.13), (-0.5, 0.15, 0.1), (0.05, 0.62, 0.09), (0.15, 0.2, 0.07), (-0.2, 0.45, 0.06)]:
        rock(t, x, y, s)
    for x, y in t.scatter(int(14 * P["density"]), 0.15, 0.8, FRONT):
        (px, py), z = t.at(x, y)
        blob((px, py), z + 0.02, 0.055, mat(P["heather"]), 0.6, 0.2)
    for x, y in t.scatter(int(8 * P["density"]), 0.2, 0.8, FRONT):
        grass_tuft(t, x, y, 0.8)


def forest(t):
    log(t, 0.1, -0.05, 0.6)
    for x, y, h in [(-0.5, 0.3, 0.9), (0.1, 0.55, 1.05), (0.55, 0.25, 0.85), (-0.6, -0.15, 0.75), (-0.15, 0.2, 1.0), (0.4, -0.25, 0.7), (-0.25, 0.65, 0.8)]:
        tree(t, x, y, h)


def log(t, x, y, a):
    (px, py), z = t.at(x, y)
    bpy.ops.mesh.primitive_cylinder_add(vertices=7, radius=0.04, depth=0.42, location=(px, py, z + 0.03), rotation=(math.pi / 2, 0, a))
    bpy.context.object.data.materials.append(mat(P["trunk"]))


def pebbles(t):
    for x, y in t.scatter(P["pebbles"], 0.2, 0.85):
        rock(t, x, y, random.uniform(0.02, 0.035))


CAM_TILT = math.radians(47 if len(ARGS) > 4 and ARGS[4] == "full" else 50)
AX_U = Vector((1, 0, 0))
AX_V = Vector((0, math.cos(CAM_TILT), math.sin(CAM_TILT)))
AX_W = Vector((0, -math.sin(CAM_TILT), math.cos(CAM_TILT)))
FLAT = {}
PARCHMENT, DARK, CREAM = "#efe3c8", "#4a3726", "#f2e6cc"


def flat(hexcode):
    if hexcode not in FLAT:
        m = bpy.data.materials.new("flat" + hexcode)
        m.use_nodes = True
        nodes = m.node_tree.nodes
        nodes.remove(nodes["Principled BSDF"])
        e = nodes.new("ShaderNodeEmission")
        e.inputs["Color"].default_value = (*lin(hexcode), 1)
        m.node_tree.links.new(e.outputs[0], nodes["Material Output"].inputs[0])
        FLAT[hexcode] = m
    return FLAT[hexcode]


def circle(cx, cy, r, n=40):
    return [(cx + r * math.cos(2 * math.pi * i / n), cy + r * math.sin(2 * math.pi * i / n)) for i in range(n)]


def arc(cx, cy, rx, ry, a0, a1, n=28):
    return [(cx + rx * math.cos(a0 + (a1 - a0) * i / n), cy + ry * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]


def hexagon(r):
    return [(r * math.cos(math.radians(90 + 60 * i)), r * math.sin(math.radians(90 + 60 * i))) for i in range(6)]


def leaf(bx, by, tilt, length, width, n=16):
    right = [(width * math.sin(math.pi * i / n) ** 0.7, length * i / n) for i in range(n + 1)]
    left = [(-x, y) for x, y in reversed(right[1:-1])]
    c, s = math.cos(-math.radians(tilt)), math.sin(-math.radians(tilt))
    return [(bx + x * c - y * s, by + x * s + y * c) for x, y in right + left]


def leafy_greens_icon():
    return [(leaf(0, -0.62, -40, 0.95, 0.3), "#3f6f28"), (leaf(0, -0.62, 40, 0.95, 0.3), "#3f6f28"),
            (leaf(0, -0.62, 0, 1.15, 0.36), "#5b8f34"), (leaf(0, -0.55, 0, 0.95, 0.035), "#b5cf86")]


def berries_icon():
    shapes = [(leaf(0.02, 0.32, 40, 0.48, 0.16), "#4f7f2c")]
    for x, y in [(-0.25, -0.25), (0.25, -0.25), (0, 0.12)]:
        shapes += [(circle(x, y, 0.27), "#8e1e2c"), (circle(x - 0.09, y + 0.09, 0.07), "#e3a3a3")]
    return shapes


def mushrooms_icon():
    stem = [(-0.17, -0.62), (0.17, -0.62), (0.12, -0.08), (-0.12, -0.08)]
    cap = arc(0, -0.12, 0.64, 0.56, 0, math.pi)
    return [(stem, "#b08f62"), (cap, "#8a4a2a")] + [(circle(x, y, r), PARCHMENT) for x, y, r in [(-0.28, 0.08, 0.08), (0.12, 0.24, 0.07), (0.34, 0.0, 0.06)]]


def fruits_icon():
    return [(leaf(0.04, 0.36, 55, 0.42, 0.15), "#4f7f2c"), ([(-0.035, 0.25), (0.035, 0.25), (0.06, 0.56), (-0.01, 0.56)], "#5a3d22"),
            (circle(0, -0.12, 0.5), "#c4472b"), (circle(-0.2, 0.06, 0.1), "#f0b08a")]


def birth_icon():
    return [(circle(-0.2, 0.32, 0.17), CREAM), (arc(-0.2, -0.56, 0.32, 0.66, 0, math.pi), CREAM),
            (circle(0.3, 0.02, 0.12), CREAM), (arc(0.3, -0.56, 0.21, 0.42, 0, math.pi), CREAM)]


def food_icon():
    return [(arc(0, -0.08, 0.5, 0.3, 0, math.pi), "#d9a441"), ([(-0.66, -0.12), (0.66, -0.12), (0.66, -0.04), (-0.66, -0.04)], CREAM),
            (arc(0, -0.12, 0.6, 0.46, math.pi, 2 * math.pi), CREAM)] + [(circle(x, y, 0.06), CREAM) for x, y in [(-0.2, 0.4), (0, 0.5), (0.2, 0.4)]]


def morale_icon():
    outer = [(0, 0.66)] + arc(0, -0.22, 0.42, 0.42, math.radians(25), math.radians(-205), 30)
    inner = [(0, 0.2)] + arc(0, -0.34, 0.22, 0.22, math.radians(25), math.radians(-205), 20)
    return [(outer, "#e08a2a"), (inner, CREAM)]


UP_AXES = (Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1)))


def shape(points, origin, size, layer, colour, axes=None):
    au, av, aw = axes or (AX_U, AX_V, AX_W)
    bm = bmesh.new()
    vs = [bm.verts.new(origin + size * (u * au + v * av) + layer * 0.004 * aw) for u, v in points]
    bm.faces.new(vs)
    link("icon", bm, flat(colour))


def token(origin, size, frame, icon, axes=None, base=0):
    shape(frame[0], origin, size, base, frame[1], axes)
    shape(frame[2], origin, size, base + 1, frame[3], axes)
    for layer, (points, colour) in enumerate(icon(), start=base + 2):
        shape(points, origin, size, layer, colour, axes)


def stadium(half_width, radius):
    c = half_width - radius
    return arc(c, 0, radius, radius, -math.pi / 2, math.pi / 2, 16) + arc(-c, 0, radius, radius, math.pi / 2, 3 * math.pi / 2, 16)


def standing(t, food, work):
    z = TOP + 0.24
    token(Vector((t.cx - 0.3, t.cy - 0.58, z)), 0.21, FOOD_FRAME, food)
    token(Vector((t.cx + 0.3, t.cy - 0.58, z)), 0.21, WORK_FRAME, work)


def lying(t, food, work):
    for dx, sides, rot, frame, icon in [(-0.3, 32, 0, FOOD_FRAME, food), (0.3, 6, math.pi / 2, WORK_FRAME, work)]:
        x, y = dx, -0.5
        z = max(t.h(x + 0.25 * math.cos(a), y + 0.25 * math.sin(a)) for a in [k * math.pi / 4 for k in range(8)] + [0]) + 0.03
        z = max(z, t.h(x, y) + 0.03)
        prism(sides, 0.3, 0.29, z - 0.08, z, mat("#5b4632", 0.8), (t.cx + x, t.cy + y), rot)
        token(Vector((t.cx + x, t.cy + y, z + 0.002)), 0.26, frame, icon, UP_AXES)


def plate(t, food, work):
    size = 0.26
    origin = Vector((t.cx, t.cy - 0.2, TOP + 0.85))
    tip = origin - 0.98 * size * AX_V
    (gx, gy), gz = t.at(0, tip.y - t.cy)
    prism(8, 0.014, 0.014, gz - 0.01, tip.z, mat("#3b2a1c", 0.6), (tip.x, tip.y))
    prism(16, 0.06, 0.0, gz - 0.01, gz + 0.004, mat("#3b2a1c", 0.6), (tip.x, tip.y))
    shape([(-0.22, -0.55), (0.22, -0.55), (0, -0.98)], origin, size, 0, DARK)
    shape(stadium(1.3, 0.66), origin, size, 0, DARK)
    shape(stadium(1.2, 0.56), origin, size, 1, PARCHMENT)
    token(origin - 0.6 * size * AX_U, 0.5 * size, FOOD_FRAME, food, None, 2)
    token(origin + 0.6 * size * AX_U, 0.5 * size, WORK_FRAME, work, None, 2)


def label(text, origin):
    bpy.ops.object.text_add(location=origin, rotation=(CAM_TILT, 0, 0))
    o = bpy.context.object
    o.data.body = text
    o.data.align_x = "CENTER"
    o.data.size = 0.11
    o.data.materials.append(flat("#3b2a1c"))


FOOD_FRAME = (circle(0, 0, 1), DARK, circle(0, 0, 0.88), PARCHMENT)
WORK_FRAME = (hexagon(1.05), PARCHMENT, hexagon(0.93), DARK)
HEXES = [("Hex 25 - Meadows", leafy_greens_icon, "Leafy Greens", birth_icon, "Birth"),
         ("Hex 23 - Tundra", berries_icon, "Berries", food_icon, "Food"),
         ("Hex 65 - Highlands", mushrooms_icon, "Mushrooms", morale_icon, "Morale"),
         ("Hex 11 - Forest", fruits_icon, "Fruits", birth_icon, "Birth")]


def tokens(t, i):
    name, food, food_name, work, work_name = HEXES[i]
    {"standing": standing, "lying": lying, "plate": plate}[MODE](t, food, work)
    label(name, (t.cx, t.cy - 1.25, 0))
    label(food_name + "   |   works " + work_name, (t.cx, t.cy - 1.45, 0))


P.update(meadows="#86a046", jungle="#3f7a2a", taiga="#55603d", shrublands="#b08c4c", wetlands="#6f7a45", sea_floor="#b8a57a",
         mountain_belt="#8a8070", unexplored="#6b5a45", pine="#2f4f33", jungle_leaf="#3c8a2e", water="#3f7ea0", reed="#a7a04c",
         peak="#8b847a", dry="#9a8a4a")


def stroke(points, width):
    left, right = [], []
    for i, (x, y) in enumerate(points):
        ax, ay = points[max(i - 1, 0)]
        bx, by = points[min(i + 1, len(points) - 1)]
        dx, dy = bx - ax, by - ay
        n = math.hypot(dx, dy) or 1
        nx, ny = -dy / n * width / 2, dx / n * width / 2
        left.append((x + nx, y + ny))
        right.append((x - nx, y - ny))
    return left + list(reversed(right))


def ellipse(cx, cy, rx, ry, n=36):
    return [(cx + rx * math.cos(2 * math.pi * i / n), cy + ry * math.sin(2 * math.pi * i / n)) for i in range(n)]


def nuts_icon():
    return [(ellipse(0, -0.22, 0.38, 0.44), "#b07a3e"), (arc(0, 0.1, 0.5, 0.32, 0, math.pi), "#5e3d22"),
            ([(-0.05, 0.38), (0.05, 0.38), (0.07, 0.6), (-0.03, 0.6)], "#5e3d22")]


def tubers_icon():
    return [(leaf(0.05, 0.1, -25, 0.5, 0.15), "#4f7f2c"), (leaf(0.05, 0.1, 35, 0.42, 0.13), "#5b8f34"),
            (ellipse(0, -0.22, 0.58, 0.38), "#a2703f")] + [(circle(x, y, 0.045), "#5e3d22") for x, y in [(-0.3, -0.15), (0.12, -0.32), (0.32, -0.08)]]


def legumes_icon():
    peas = [(circle(-0.6 + 0.94 * d, -0.25 + 0.34 * d, 0.12), "#b5d77a") for d in (0.36, 0.64, 0.92)]
    return [(leaf(-0.6, -0.25, 70, 1.25, 0.32), "#4f8a2c")] + peas


def waterbody_icon():
    return [(stroke([(x / 10, y + 0.1 * math.sin(x / 10 * 2 * math.pi / 0.6)) for x in range(-6, 7)], 0.14), "#3d7fa6") for y in (0.18, -0.22)]


def mountain_icon():
    return [([(-0.1, -0.5), (0.66, -0.5), (0.3, 0.28)], "#8b847a"), ([(-0.66, -0.5), (0.36, -0.5), (-0.15, 0.52)], "#5f594f"),
            ([(-0.32, 0.17), (0.02, 0.17), (-0.15, 0.52)], "#f6f3ec")]


def herds_icon():
    horns = [(stroke([(s * 0.2, 0.22), (s * 0.45, 0.28), (s * 0.6, 0.5)], 0.11), "#8c7a5a") for s in (-1, 1)]
    ears = [(leaf(s * 0.22, 0.12, s * 100, 0.26, 0.09), "#5a3d24") for s in (-1, 1)]
    return horns + ears + [(ellipse(0, -0.05, 0.3, 0.42), "#6b4a2e"), (ellipse(0, -0.33, 0.22, 0.15), "#a07a55")] + \
        [(circle(s * 0.12, 0.05, 0.045), "#2a1d12") for s in (-1, 1)]


def grains_icon():
    kernels = [(leaf(0, -0.15 + 0.2 * i, s * 40, 0.27, 0.09), "#c8902e") for i in range(4) for s in (-1, 1)]
    return [(stroke([(0, -0.65), (0, 0.5)], 0.05), "#9a6e22")] + kernels + [(leaf(0, 0.55, 0, 0.22, 0.08), "#c8902e")]


def research_icon():
    top = [(-0.62 + 1.24 * i / 20, 0.36 * math.sin(math.pi * i / 20) ** 0.9) for i in range(21)]
    bottom = [(x, -y) for x, y in reversed(top[1:-1])]
    return [(top + bottom, CREAM), (circle(0, 0, 0.25), "#6fa3c8"), (circle(0, 0, 0.1), DARK)]


def skill_icon():
    return [(leaf(0, -0.62, 0, 1.24, 0.44), CREAM), ([(-0.2, -0.2), (0.05, -0.05), (-0.1, 0.2)], "#cbb990"),
            ([(0.15, -0.35), (0.3, -0.1), (0.08, -0.15)], "#cbb990")]


def culture_icon():
    pts = [((0.04 + 0.046 * a) * math.cos(a), (0.04 + 0.046 * a) * math.sin(a)) for a in [i * 0.2 for i in range(64)]]
    return [(stroke(pts, 0.11), CREAM)]


def production_icon():
    c, s = math.cos(math.radians(45)), math.sin(math.radians(45))
    head = [(0.25 + x * c - y * s, 0.25 + x * s + y * c) for x, y in [(-0.17, -0.36), (0.17, -0.36), (0.17, 0.36), (-0.17, 0.36)]]
    return [(stroke([(-0.48, -0.55), (0.25, 0.25)], 0.13), CREAM), (head, "#b9b3a8")]


def health_icon():
    red = "#d0564a"
    return [(circle(-0.25, 0.12, 0.3), red), (circle(0.25, 0.12, 0.3), red), ([(-0.53, 0.02), (0.53, 0.02), (0, -0.6)], red)]


def opportunity_icon():
    def foot(x, y):
        return [(ellipse(x, y, 0.15, 0.27), CREAM)] + [(circle(x - 0.11 + 0.075 * k, y + 0.34 - 0.03 * abs(k - 1.5), 0.045), CREAM) for k in range(4)]
    return foot(-0.22, -0.3) + foot(0.22, 0.05)


def influence_icon():
    waves = [(stroke(arc(-0.45, 0, r, r, math.radians(-45), math.radians(45), 12), 0.1), CREAM) for r in (0.32, 0.57, 0.82)]
    return [(circle(-0.45, 0, 0.12), CREAM)] + waves


def strength_icon():
    return [(stroke([(-0.5, -0.55), (0.28, 0.23)], 0.09), CREAM), (leaf(0.22, 0.17, 45, 0.48, 0.17), "#b8b2a8")]


def action_icon():
    return [(stroke([(dx - 0.3, 0.4), (dx + 0.05, 0), (dx - 0.3, -0.4)], 0.15), CREAM) for dx in (-0.05, 0.35)]


BOTTOM = {"Berries": berries_icon, "Fruits": fruits_icon, "Leafy Greens": leafy_greens_icon, "Legumes": legumes_icon,
          "Mushrooms": mushrooms_icon, "Nuts": nuts_icon, "Tubers": tubers_icon, "Waterbody": waterbody_icon,
          "Mountain": mountain_icon, "Herds": herds_icon, "Grains": grains_icon}
WORK = {"Research": research_icon, "Food": food_icon, "Skill": skill_icon, "Culture": culture_icon, "Production": production_icon,
        "Health": health_icon, "Opportunity": opportunity_icon, "Birth": birth_icon, "Morale": morale_icon,
        "Influence": influence_icon, "Strength": strength_icon, "Action": action_icon}


def pine(t, x, y, h):
    (px, py), z = t.at(x, y)
    prism(5, 0.03 * h, 0.025 * h, z - 0.02, z + 0.15 * h, mat(P["trunk"]), (px, py))
    for k, (r, z0, z1) in enumerate([(0.17, 0.1, 0.42), (0.13, 0.3, 0.6), (0.09, 0.48, 0.76)]):
        prism(7, r * h, 0, z + z0 * h, z + z1 * h, mat(P["pine"]), (px, py), random.random())


def jungle_tree(t, x, y, h):
    (px, py), z = t.at(x, y)
    prism(5, 0.035 * h, 0.025 * h, z - 0.02, z + 0.6 * h, mat(P["trunk"]), (px, py))
    blob((px, py), z + 0.64 * h, 0.22 * h, mat(P["jungle_leaf"]), 0.45, 0.2)
    blob((px + 0.06 * h, py + 0.04), z + 0.7 * h, 0.15 * h, mat(P["jungle_leaf"]), 0.5, 0.2)


def fern(t, x, y):
    (px, py), z = t.at(x, y)
    blob((px, py), z + 0.03, 0.09, mat(P["greens"]), 0.5, 0.3)


def pond(t, x, y, r):
    (px, py), z = t.at(x, y)
    z = max(t.h(x + r * math.cos(a), y + r * math.sin(a)) for a in [k * math.pi / 4 for k in range(8)] + [0])
    o = prism(10, r, r, z - 0.06, z + 0.008, mat(P["water"], 0.12), (px, py), random.random())
    for v in o.data.vertices:
        v.co.x = px + (v.co.x - px) * random.uniform(0.85, 1.1)
        v.co.y = py + (v.co.y - py) * random.uniform(0.85, 1.1)
    for k in range(10):
        a = random.uniform(0, 2 * math.pi)
        (qx, qy), qz = t.at(x + (r + 0.04) * math.cos(a), y + (r + 0.04) * math.sin(a))
        prism(4, 0.012, 0.004, qz - 0.01, qz + random.uniform(0.12, 0.22), mat(P["reed"]), (qx, qy))


def outcrop(t, x, y, s):
    (px, py), z = t.at(x, y)
    prism(6, 0.3 * s, 0, z - 0.03, z + 0.5 * s, mat(P["peak"]), (px, py), 0.3)
    prism(5, 0.2 * s, 0, z - 0.03, z + 0.3 * s, mat(P["rock"]), (px + 0.2 * s, py - 0.08 * s), 0.9)


def land_props(t, land):
    n = P["density"]
    if land == "Meadows":
        meadows(t)
    elif land == "Tundra":
        tundra(t)
    elif land == "Highlands":
        highlands(t)
    elif land == "Forest":
        for x, y, h in [(-0.5, 0.3, 0.9), (0.1, 0.55, 1.05), (0.55, 0.25, 0.85), (-0.6, -0.15, 0.75), (-0.15, 0.2, 1.0), (0.4, -0.2, 0.7)]:
            tree(t, x, y, h)
    elif land == "Taiga":
        for x, y in t.scatter(int(8 * n), 0.15, 0.75, FRONT):
            pine(t, x, y, random.uniform(0.8, 1.15))
        for x, y in t.scatter(3, 0.2, 0.7, FRONT):
            snow_patch(t, x, y, 0.5)
    elif land == "Jungle":
        for x, y in t.scatter(int(6 * n), 0.1, 0.72, FRONT):
            jungle_tree(t, x, y, random.uniform(0.9, 1.2))
        for x, y in t.scatter(int(10 * n), 0.1, 0.8, FRONT):
            fern(t, x, y)
    elif land == "Shrublands":
        for x, y in t.scatter(int(7 * n), 0.1, 0.8, FRONT):
            shrub(t, x, y, random.uniform(0.7, 1.2))
        for x, y in t.scatter(int(10 * n), 0.1, 0.8, FRONT):
            grass_tuft(t, x, y, 0.8)
    elif land == "Wetlands":
        pond(t, -0.3, 0.25, 0.22)
        pond(t, 0.35, 0.05, 0.16)
        for x, y in t.scatter(int(10 * n), 0.1, 0.8, FRONT + [(-0.3, 0.25, 0.3), (0.35, 0.05, 0.24)]):
            grass_tuft(t, x, y, 1.1)


def mountain_belt(t):
    for x, y, s, h in [(-0.2, 0.15, 0.55, 1.3), (0.35, 0.25, 0.45, 1.0), (0.1, -0.35, 0.4, 0.8), (-0.5, -0.25, 0.3, 0.6)]:
        (px, py), z = t.at(x, y)
        rot = random.random()
        prism(6, s, 0, z - 0.03, z + s * h * 1.6, mat(P["peak"]), (px, py), rot)
        prism(6, s * 0.32, 0, z + s * h * 1.6 * 0.68, z + s * h * 1.6 + 0.004, mat(P["snow"]), (px, py), rot)


def sea(t):
    prism(6, R * 0.985, R * 0.985, TOP - 0.1, TOP + 0.02, mat(P["water"], 0.15), (t.cx, t.cy), math.radians(30))
    for k in range(6):
        x, y = random.uniform(-0.55, 0.55), random.uniform(-0.55, 0.55)
        o = prism(6, 0.1, 0.1, TOP + 0.02, TOP + 0.026, mat("#d9e6ea", 0.4), (t.cx + x, t.cy + y), 0)
        o.scale.y = 0.18


def unexplored(t):
    prism(6, R * 0.8, R * 0.8, TOP - 0.01, TOP + 0.008, mat("#5d4d3b"), (t.cx, t.cy), math.radians(30))
    prism(6, R * 0.7, R * 0.7, TOP, TOP + 0.012, mat(P["unexplored"]), (t.cx, t.cy), math.radians(30))



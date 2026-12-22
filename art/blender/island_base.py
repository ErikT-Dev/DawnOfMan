import os, sys
ART_DIR = globals().get("ART_DIR") or os.path.dirname(sys.argv[sys.argv.index("--") + 3])
exec(open(os.path.join(ART_DIR, "base.py"), encoding="utf-8").read())
K = 1.9
R = K
AMP = {"Wetlands": 0.3, "Forest": 0.8, "Shrublands": 0.9, "Highlands": 1.0}
P["density"] = 1.3 * K * K
Tile.at = lambda self, x, y: ((self.cx + K * x, self.cy + K * y), self.h(K * x, K * y))

TILES = [
    ("Wetlands", "Research", "Waterbody", [(+1, "Research"), (-3, "Production"), (-1, "Skill"), (-1, "Culture")]),
    ("Forest", "Food", "Mushrooms", [(+3, "Food")]),
    ("Shrublands", "Morale", "Leafy Greens", [(+1, "Morale"), (-1, "Culture")]),
    ("Highlands", "Culture", "Tubers", [(+1, "Culture")]),
]
FONT = bpy.data.fonts.load("C:/Windows/Fonts/bahnschrift.ttf")
PLUS, MINUS = "#2f5a1c", "#9a2c1e"
CHIP_FRAME = (circle(0, 0, 1), DARK, circle(0, 0, 0.9), DARK)
PLAQUE_Y = -0.86
CLEARING = (0.0, 0.3, 0.62)


def rounded_rect(hw, hh, r, n=8):
    pts = []
    for cx, cy, a0 in [(hw - r, hh - r, 0), (-hw + r, hh - r, 90), (-hw + r, -hh + r, 180), (hw - r, -hh + r, 270)]:
        pts += [(cx + r * math.cos(math.radians(a0 + 90 * i / n)), cy + r * math.sin(math.radians(a0 + 90 * i / n))) for i in range(n + 1)]
    return pts


def slab(points, cx, cy, z0, z1, material):
    bm = bmesh.new()
    bot = [bm.verts.new((cx + x, cy + y, z0)) for x, y in points]
    top = [bm.verts.new((cx + x, cy + y, z1)) for x, y in points]
    bm.faces.new(list(reversed(bot)))
    bm.faces.new(top)
    n = len(points)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((bot[i], bot[j], top[j], top[i]))
    return link("slab", bm, material)


def text(body, at, size, colour):
    bpy.ops.object.text_add(location=at, rotation=(TILT, 0, 0))
    o = bpy.context.object
    o.data.body = body
    o.data.font = FONT
    o.data.align_x = "CENTER"
    o.data.align_y = "CENTER"
    o.data.size = size
    o.data.materials.append(flat(colour))


def bottom_half(hw, hh, r, split, n=8):
    pts = [(hw, split), (-hw, split)]
    for cx, cy, a0 in [(-hw + r, -hh + r, 180), (hw - r, -hh + r, 270)]:
        pts += [(cx + r * math.cos(math.radians(a0 + 90 * i / n)), cy + r * math.sin(math.radians(a0 + 90 * i / n))) for i in range(n + 1)]
    return pts


def plaque_size(effects):
    return max(0.5, 0.07 + 0.2 * len(effects)), 0.33


TILT = math.radians(25)
TU = Vector((1, 0, 0))
TV = Vector((0, math.cos(TILT), math.sin(TILT)))
TW = Vector((0, -math.sin(TILT), math.cos(TILT)))
TILTED = (TU, TV, TW)


def wedge(points, front, z0, material):
    bm = bmesh.new()
    top = [front + x * TU + y * TV for x, y in points]
    bot = [bm.verts.new((p.x, p.y, z0)) for p in top]
    top = [bm.verts.new(p) for p in top]
    bm.faces.new(list(reversed(bot)))
    bm.faces.new(top)
    n = len(points)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((bot[i], bot[j], top[j], top[i]))
    return link("wedge", bm, material)


def plaque(t, food, work, effects):
    hw, hh = plaque_size(effects)
    cx, cy = t.cx, t.cy + PLAQUE_Y
    depth = 2 * hh * math.cos(TILT)
    ground = min(t.h(x, PLAQUE_Y - hh + depth * k / 4) for x in [hw * k / 4 for k in range(-4, 5)] for k in range(5))
    front_z = max(t.h(x, PLAQUE_Y - hh) for x in [hw * k / 4 for k in range(-4, 5)]) + 0.04
    front = Vector((cx, cy - hh, front_z))
    wedge([(x, y + hh + 0.04) for x, y in rounded_rect(hw + 0.04, hh + 0.04, 0.12)], front - 0.04 * TV - 0.002 * TW, ground - 0.05, mat("#5b4632", 0.8))
    origin = front + hh * TV + 0.004 * TW
    shape(rounded_rect(hw, hh, 0.09), origin, 1, 0, PARCHMENT, TILTED)
    token(origin - 0.16 * TU + 0.165 * TV, 0.125, FOOD_FRAME, food, TILTED, 1)
    token(origin + 0.16 * TU + 0.165 * TV, 0.125, WORK_FRAME, work, TILTED, 1)
    shape(bottom_half(hw, hh, 0.09, 0.0), origin, 1, 1, "#e9d7a4", TILTED)
    shape(rounded_rect(hw, 0.008, 0.006, 2), origin, 1, 2, "#c6ac72", TILTED)
    chip_w = 0.4
    x0 = -chip_w * (len(effects) - 1) / 2
    for k, (amount, resource) in enumerate(effects):
        row = origin + (x0 + k * chip_w) * TU - 0.165 * TV
        sign = ("+" if amount > 0 else "–") + str(abs(amount))
        text(sign, row - 0.08 * TU + 0.012 * TW, 0.22, PLUS if amount > 0 else MINUS)
        token(row + 0.11 * TU, 0.09, CHIP_FRAME, WORK[resource], TILTED, 2)


def clear_front(objects, cx, cy, hw, hh):
    for o in objects:
        if o.type != "MESH":
            continue
        pts = [o.matrix_world @ v.co for v in o.data.vertices]
        xs = [p.x for p in pts]
        ys = [p.y for p in pts]
        if max(xs) > cx - hw - 0.08 and min(xs) < cx + hw + 0.08 and min(ys) < cy + hh + 0.12:
            bpy.data.objects.remove(o, do_unlink=True)


def forest(t):
    for x, y in t.scatter(24, 0.0, 0.85):
        tree(t, x, y, random.uniform(0.8, 1.1))
    for x, y in t.scatter(7, 0.1, 0.8):
        mushroom(t, x, y, 1.0)


def wetlands(t):
    pond(t, -0.45, 0.5, 0.3)
    pond(t, 0.5, 0.1, 0.25)
    for x, y in t.scatter(int(16 * P["density"] / K), 0.1, 0.85, [(-0.45, 0.5, 0.2), (0.5, 0.1, 0.17)]):
        grass_tuft(t, x, y, 1.1)


def shrublands(t):
    for x, y in t.scatter(int(9 * P["density"] / K), 0.1, 0.85):
        shrub(t, x, y, random.uniform(0.8, 1.3))
    for x, y in t.scatter(5, 0.15, 0.8):
        leafy_greens(t, x, y, 1.2)
    for x, y in t.scatter(int(14 * P["density"] / K), 0.1, 0.85):
        grass_tuft(t, x, y, 0.8)


KEEP_OUT = [0, 0]


def hex_inside(x, y, limit):
    return max(abs(x * math.cos(a) + y * math.sin(a)) for a in (0, math.pi / 3, 2 * math.pi / 3)) <= limit


def scatter(self, count, rmin, rmax, avoid=()):
    spots, tries = [], 0
    hw, hh = KEEP_OUT
    while len(spots) < count and tries < 20000:
        tries += 1
        x, y = random.uniform(-1, 1), random.uniform(-1, 1)
        if not hex_inside(x, y, 0.866 * min(rmax, 0.8)) or math.hypot(x, y) < rmin:
            continue
        if abs(K * x) < hw + 0.12 and K * y < PLAQUE_Y + hh + 0.15:
            continue
        if math.hypot(K * x - CLEARING[0], K * y - CLEARING[1]) < CLEARING[2]:
            continue
        if abs(K * x) < CLEARING[2] * 0.9 and K * y < CLEARING[1]:
            continue
        if any((x - ax) ** 2 + (y - ay) ** 2 < ar ** 2 for ax, ay, ar in avoid if ar < 0.26):
            continue
        spots.append((x, y))
    return spots


Tile.scatter = scatter
MOUNDS = [(-0.4, 0.4, 0.27, 0.6), (0.38, 0.45, 0.24, 0.45), (0.02, 0.1, 0.2, 0.28), (-0.66, -0.2, 0.2, 0.25), (0.64, -0.12, 0.18, 0.22)]


class HillTile(Tile):
    def h(self, x, y):
        lift = sum(top * math.exp(-((x - K * mx) ** 2 + (y - K * my) ** 2) / (K * r) ** 2) for mx, my, r, top in MOUNDS)
        n = noise.noise(Vector((x * 1.3, y * 1.3, self.seed)))
        return TOP + (lift + 0.08 * (n + 0.5)) * self.falloff(x, y)

    def surface(self, ground):
        bm = bmesh.new()
        c = bm.verts.new((0, 0, 0))
        ring = [bm.verts.new((R * 0.985 * math.cos(math.radians(30 + 60 * i)), R * 0.985 * math.sin(math.radians(30 + 60 * i)), 0)) for i in range(6)]
        for i in range(6):
            bm.faces.new((c, ring[i], ring[(i + 1) % 6]))
        bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=22, use_grid_fill=True)
        for v in bm.verts:
            v.co.z = self.h(v.co.x, v.co.y)
            v.co.x += self.cx
            v.co.y += self.cy
        o = link("surface", bm, mat(ground))
        for shade in (1 - P["patch"], 1 + P["patch"]):
            o.data.materials.append(mat(shift(ground, shade)))
        for poly in o.data.polygons:
            c = poly.center
            n = noise.noise(Vector((c.x * 2.0, c.y * 2.0, self.seed + 5)))
            poly.material_index = 1 if n < -0.15 else 2 if n > 0.2 else 0

    def falloff(self, x, y):
        d = max(abs(x * math.cos(a) + y * math.sin(a)) for a in (0, math.pi / 3, 2 * math.pi / 3)) / (R * 0.866)
        f = max(0.0, min(1.0, (1 - d) / 0.25))
        return f * f * (3 - 2 * f)


def highlands_props(t):
    for mx, my, r, top in MOUNDS[:2]:
        for k in range(3):
            a = random.uniform(0, 2 * math.pi)
            rock(t, mx + 0.08 * math.cos(a), my + 0.08 * math.sin(a), random.uniform(0.08, 0.15))
    for x, y in t.scatter(10, 0.1, 0.8):
        rock(t, x, y, random.uniform(0.05, 0.1))
    for x, y in t.scatter(40, 0.05, 0.85):
        (px, py), z = t.at(x, y)
        blob((px, py), z + 0.02, 0.055, mat(P["heather"]), 0.6, 0.2)
    for x, y in t.scatter(5, 0.15, 0.8):
        (px, py), z = t.at(x, y)
        for k in range(3):
            blob((px + 0.05 * k, py + 0.03 * (k % 2)), z + 0.02, 0.06, mat("#a2703f"), 0.6, 0.2)
        for k in range(4):
            prism(3, 0.015, 0, z, z + 0.14, mat(P["greens"]), (px + random.uniform(-0.04, 0.08), py + random.uniform(-0.03, 0.04)))
    for x, y in t.scatter(30, 0.1, 0.85):
        grass_tuft(t, x, y, 0.8)
    for x, y in t.scatter(3, 0.2, 0.7):
        shrub(t, x, y, 1.0)


PROPS = {"Highlands": highlands_props, "Forest": forest, "Wetlands": wetlands, "Shrublands": shrublands}
SPOTS = [(-W * K / 2, 0.75 * K), (W * K / 2, 0.75 * K), (0, -0.75 * K), (W * K, -0.75 * K)]

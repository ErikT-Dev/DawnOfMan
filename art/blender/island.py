import os, sys
_dir = os.path.dirname(sys.argv[sys.argv.index("--") + 3])
exec(open(os.path.join(_dir, "island_base.py"), encoding="utf-8").read())
exec(open(os.path.join(_dir, "units_lib.py"), encoding="utf-8").read())
THATCH, WALL, HIDE2, STONE2 = "#c9a85a", "#a0825a", "#c2a27a", "#9a958c"
AMP.update({"Meadows": 0.5, "Taiga": 0.8, "Tundra": 0.7, "Jungle": 0.8, "Mountain Belt": 1.2})
P.update(sand="#d8c08a", wet_sand="#b9a274", shallow="#5f9fb0", seabed="#8f7d5c")
random.seed(7)
import math
CLEARING = (0.0, 0.3, 0.0)

import re
FOOD_TYPES = {"Berries", "Fruits", "Leafy Greens", "Legumes", "Mushrooms", "Nuts", "Tubers"}
POOLS = {}
HEX_ROWS = []
for line in open(os.path.join(_dir, "..", "..", "harness", "spec", "data", "hexes.yaml"), encoding="utf-8").read().splitlines():
    text = line.strip()
    if text.startswith("- hex:"):
        HEX_ROWS.append({})
    elif HEX_ROWS and ":" in text and not text.startswith("#"):
        key, value = text.split(":", 1)
        HEX_ROWS[-1][key.strip()] = value.strip().strip('"')
for row in HEX_ROWS:
    effects = [(int(n), res) for n, res in re.findall(r"([+-]\d+) (\w+)", row["effect"])]
    POOLS.setdefault(row["land"], []).append((row["land"], row["work"], row["extra"], effects))
DIRS = [(1, 0), (0, 1), (-1, 1), (-1, 0), (0, -1), (1, -1)]
SIZE = 60


def hex_dist(a, b):
    dq, dr = a[0] - b[0], a[1] - b[1]
    return (abs(dq) + abs(dr) + abs(dq + dr)) // 2


def near(c):
    return [(c[0] + dq, c[1] + dr) for dq, dr in DIRS]


def world(c):
    return W * (c[0] + c[1] / 2), -1.5 * c[1]


def grow_shape():
    cells = {(0, 0)}
    while len(cells) < SIZE:
        frontier = {n for c in cells for n in near(c)} - cells
        def cost(c):
            x, y = world(c)
            squarish = max(abs(x) / 1.15, abs(y)) * 0.7 + math.hypot(x, y) * 0.3
            return squarish + random.uniform(0, 2.6)
        cells.add(min(frontier, key=cost))
    for _ in range(3):
        holes = {n for c in cells for n in near(c)} - cells
        for h in holes:
            if sum(n in cells for n in near(h)) >= 5:
                cells.add(h)
    return cells


LANDS = ["Forest", "Highlands", "Jungle", "Meadows", "Shrublands", "Taiga", "Tundra", "Wetlands"]


def paint_terrain(cells):
    land = {}
    regions = [("Mountain Belt", 2)]
    total = len(cells) - 2
    share = {name: total // len(LANDS) for name in LANDS}
    for name in random.sample(LANDS, total - sum(share.values())):
        share[name] += 1
    for name, n in share.items():
        while n > 0:
            size = min(n, random.choice([1, 2, 3, 3, 4, 4, 5]))
            regions.append((name, size))
            n -= size
    random.shuffle(regions)
    grown = []
    free = list(cells)
    random.shuffle(free)
    for name, size in regions:
        seed = next((c for c in free if c not in land and all(land.get(n) != name for n in near(c))), None)
        if seed is None:
            seed = next((c for c in free if c not in land), None)
        if seed is None:
            break
        land[seed] = name
        grown.append([name, size - 1, [seed]])
    progress = True
    while progress:
        progress = False
        for region in grown:
            name, left, members = region
            if left <= 0:
                continue
            options = [n for m in members for n in near(m) if n in cells and n not in land]
            if options:
                pick = random.choice(options)
                land[pick] = name
                members.append(pick)
                region[1] -= 1
                progress = True
    while len(land) < len(cells):
        for c in cells:
            if c not in land:
                around = [land[n] for n in near(c) if n in land and land[n] != "Mountain Belt"]
                if around:
                    land[c] = random.choice(around)
    return land


random.seed(int(os.environ.get("ISLAND_SEED", "11")))
CELLS = paint_terrain(grow_shape())
ISLAND = {}
ORIGINAL = {k: list(v) for k, v in POOLS.items()}
for cell in sorted(CELLS, key=lambda c: (c[1], c[0])):
    name = CELLS[cell]
    pool = POOLS[name]
    if not pool:
        pool.extend(ORIGINAL[name])
    pick = pool.pop(random.randrange(len(pool)))
    ISLAND[cell] = pick

DIRS = [(1, 0), (0, 1), (-1, 1), (-1, 0), (0, -1), (1, -1)]
SEA = sorted({(q + dq, r + dr) for q, r in ISLAND for dq, dr in DIRS} - set(ISLAND))


def centre(q, r):
    return W * K * (q + r / 2), -1.5 * K * r


def world_dir(dq, dr):
    x, y = centre(dq, dr)
    n = math.hypot(x, y)
    return x / n, y / n


INRADIUS = R * 0.866 * 0.985
SHORE = 0.55


def smooth(a):
    a = max(0.0, min(1.0, a))
    return a * a * (3 - 2 * a)


def make_island_tile(base, sea_dirs):
    class IslandTile(base):
        SEA_DIRS = sea_dirs

        def coast(self, x, y):
            if not self.SEA_DIRS:
                return 9.0
            return min(INRADIUS - (x * dx + y * dy) for dx, dy in self.SEA_DIRS)

        def h(self, x, y):
            inland = base.h(self, x, y)
            c = smooth(self.coast(x, y) / SHORE)
            return (TOP - 0.075) + (inland - (TOP - 0.075)) * c if c < 1 else inland

        def sides(self):
            rot = math.radians(30)
            top = TOP - 0.08 if self.SEA_DIRS else TOP - 0.006
            prism(6, R * 0.985, R * 0.985, 0, top * 0.55, mat(P["side"]), (self.cx, self.cy), rot)
            prism(6, R * 0.985, R * 0.985, top * 0.55, top, mat(P["soil"]), (self.cx, self.cy), rot)

        def surface(self, ground):
            HillTile.surface(self, ground)
            o = [ob for ob in scene.objects if ob.name.startswith("surface")][-1]
            o.data.materials.append(mat(P["sand"]))
            o.data.materials.append(mat(P["wet_sand"]))
            for poly in o.data.polygons:
                c = poly.center
                d = self.coast(c.x - self.cx, c.y - self.cy)
                wobble = 0.13 * noise.noise(Vector((c.x * 1.4, c.y * 1.4, 9.0))) + 0.04 * noise.noise(Vector((c.x * 5, c.y * 5, 3.0)))
                if d < 0.13 + wobble:
                    poly.material_index = 4
                elif d < 0.33 + wobble:
                    poly.material_index = 3
    return IslandTile


WATER_SHADES = ["#3d7898", "#356d8c", "#4a88a6", "#2f6683"]


def water_surface(cx, cy):
    bm = bmesh.new()
    c = bm.verts.new((0, 0, 0))
    ring = [bm.verts.new((R * 0.985 * math.cos(math.radians(30 + 60 * i)), R * 0.985 * math.sin(math.radians(30 + 60 * i)), 0)) for i in range(6)]
    for i in range(6):
        bm.faces.new((c, ring[i], ring[(i + 1) % 6]))
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=10, use_grid_fill=True)
    for v in bm.verts:
        wx, wy = cx + v.co.x, cy + v.co.y
        rim = max(abs(v.co.x * math.cos(a) + v.co.y * math.sin(a)) for a in (0, math.pi / 3, 2 * math.pi / 3)) / (R * 0.866)
        swell = 0.0 if rim > 0.97 else 0.0045 * math.sin(wx * 2.6 + wy * 1.1) + 0.003 * noise.noise(Vector((wx * 2.2, wy * 2.2, 1.0)))
        v.co = Vector((wx, wy, TOP - 0.091 + swell))
    o = link("water", bm, mat(WATER_SHADES[0], 0.08))
    for shade in WATER_SHADES[1:]:
        o.data.materials.append(mat(shade, 0.08))
    for poly in o.data.polygons:
        pc = poly.center
        n = noise.noise(Vector((pc.x * 0.9, pc.y * 0.9, 2.0))) + 0.35 * noise.noise(Vector((pc.x * 4.0, pc.y * 4.0, 6.0)))
        poly.material_index = 3 if n < -0.35 else 1 if n < -0.08 else 2 if n > 0.3 else 0
    for k in range(9):
        x, y = random.uniform(-0.85, 0.85), random.uniform(-0.75, 0.75)
        if max(abs(x * math.cos(a) + y * math.sin(a)) for a in (0, math.pi / 3, 2 * math.pi / 3)) > 1.35:
            continue
        length = random.uniform(0.12, 0.28)
        pts = [(x + length * (i / 6 - 0.5), y + 0.025 * math.sin(math.pi * i / 6)) for i in range(7)]
        bm = bmesh.new()
        left = [bm.verts.new((cx + px, cy + py, TOP - 0.0835)) for px, py in pts]
        right = [bm.verts.new((cx + px, cy + py - 0.014, TOP - 0.0835)) for px, py in pts]
        for i in range(6):
            bm.faces.new((left[i], left[i + 1], right[i + 1], right[i]))
        link("ripple", bm, mat("#9cc4d0", 0.3))


def sea_tile(q, r):
    cx, cy = centre(q, r)
    rot = math.radians(30)
    prism(6, R * 0.985, R * 0.985, 0, TOP - 0.12, mat(P["seabed"]), (cx, cy), rot)
    shallow = any((q + dq, r + dr) in ISLAND for dq, dr in DIRS)
    prism(6, R * 0.985, R * 0.985, TOP - 0.12, TOP - 0.095, mat(P["water"], 0.12), (cx, cy), rot)
    water_surface(cx, cy)
    for dq, dr in DIRS:
        if (q + dq, r + dr) not in ISLAND:
            continue
        dx, dy = world_dir(dq, dr)
        bm = bmesh.new()
        corners = []
        for side in (-1, 1):
            a = math.atan2(dy, dx) + side * math.radians(30)
            corners.append((R * 0.985 * math.cos(a), R * 0.985 * math.sin(a)))
        steps = 14
        edge = [(corners[0][0] + (corners[1][0] - corners[0][0]) * i / steps, corners[0][1] + (corners[1][1] - corners[0][1]) * i / steps) for i in range(steps + 1)]
        inner = []
        for ex, ey in edge:
            wx, wy = cx + ex, cy + ey
            depth = 0.42 + 0.22 * noise.noise(Vector((wx * 1.3, wy * 1.3, 4.0)))
            inner.append((ex - dx * depth, ey - dy * depth))
        pts = edge + list(reversed(inner))
        vs = [bm.verts.new((cx + x, cy + y, TOP - 0.083)) for x, y in pts]
        bm.faces.new(vs)
        link("shallow", bm, mat(P["shallow"], 0.12))


BLUE, RED = "#3b6fb0", "#b5432f"


def pawn(t, wx, wy, colour, leader=False):
    z = t.h(wx, wy)
    at = (t.cx + wx, t.cy + wy)
    prism(16, 0.11, 0.11, z - 0.02, z + 0.04, mat(shift(colour, 0.7), 0.6), at)
    prism(16, 0.09, 0.05, z + 0.04, z + 0.3, mat(colour, 0.5), at)
    blob(at, z + 0.36, 0.075, mat(colour, 0.5), 1.0, 0.0, 2)
    if leader:
        prism(5, 0.06, 0.0, z + 0.42, z + 0.52, mat("#d8b04a", 0.4), at)


def hut(t, wx, wy, s, colour):
    z = t.h(wx, wy)
    at = (t.cx + wx, t.cy + wy)
    prism(10, 0.17 * s, 0.17 * s, z - 0.02, z + 0.16 * s, mat("#a0825a"), at)
    prism(10, 0.22 * s, 0.0, z + 0.14 * s, z + 0.42 * s, mat("#c9a85a"), at)
    prism(10, 0.06 * s, 0.0, z + 0.36 * s, z + 0.46 * s, mat(colour, 0.5), at)


def settlement(t, colour):
    for wx, wy, s in [(-0.28, 0.5, 1.0), (0.26, 0.52, 0.9), (0.0, 0.18, 1.1)]:
        hut(t, wx, wy, s, colour)
    z = t.h(0.0, 0.0)
    prism(7, 0.07, 0.0, z, z + 0.08, mat("#e08a2a", 0.4), (t.cx + 0.3, t.cy + 0.1))
    pawn(t, -0.35, 0.12, colour)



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


def unit_at(t, wx, wy, kind="Human", sitting=False):
    a = piece(kind, RED, sitting)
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



def scaled_plaque(t, food, work, effects, sc):
    hw, hh = plaque_size(effects)
    hw, hh = hw * sc, hh * sc
    cx, cy = t.cx, t.cy + PLAQUE_Y
    depth = 2 * hh * math.cos(TILT)
    ground = min(t.h(x, PLAQUE_Y - hh + depth * k / 4) for x in [hw * k / 4 for k in range(-4, 5)] for k in range(5))
    front_z = max(t.h(x, PLAQUE_Y - hh) for x in [hw * k / 4 for k in range(-4, 5)]) + 0.04
    front = Vector((cx, cy - hh, front_z))
    rim = 0.04 * sc
    wedge([(x, y + hh + rim) for x, y in rounded_rect(hw + rim, hh + rim, 0.12 * sc)], front - rim * TV - 0.002 * TW, ground - 0.05, mat("#5b4632", 0.8))
    origin = front + hh * TV + 0.004 * TW
    shape(rounded_rect(hw, hh, 0.09 * sc), origin, 1, 0, PARCHMENT, TILTED)
    token(origin - 0.16 * sc * TU + 0.165 * sc * TV, 0.125 * sc, FOOD_FRAME, food, TILTED, 1)
    token(origin + 0.16 * sc * TU + 0.165 * sc * TV, 0.125 * sc, WORK_FRAME, work, TILTED, 1)
    shape(bottom_half(hw, hh, 0.09 * sc, 0.0), origin, 1, 1, "#e9d7a4", TILTED)
    shape(rounded_rect(hw, 0.008 * sc, 0.006, 2), origin, 1, 2, "#c6ac72", TILTED)
    chip_w = 0.4 * sc
    x0 = -chip_w * (len(effects) - 1) / 2
    for k, (amount, resource) in enumerate(effects):
        row = origin + (x0 + k * chip_w) * TU - 0.165 * sc * TV
        sign = ("+" if amount > 0 else "–") + str(abs(amount))
        text(sign, row - 0.08 * sc * TU + 0.012 * TW, 0.22 * sc, PLUS if amount > 0 else MINUS)
        token(row + 0.11 * sc * TU, 0.09 * sc, CHIP_FRAME, WORK[resource], TILTED, 2)


RED_C, BLUE_C = PLAYERS["Red"], PLAYERS["Blue"]


def as_player(colour, fn):
    def run(t):
        global RED
        RED = colour
        fn(t)
    return run


def lone(kind, sitting=False):
    return lambda t: unit_at(t, 0.0, 0.3, kind, sitting)


PURPLE_C = PLAYERS["Purple"]
PASSABLE = [c for c, h in ISLAND.items() if h[0] != "Mountain Belt"]
FOODS = [c for c in PASSABLE if ISLAND[c][2] in FOOD_TYPES]
xs0 = [world(c)[0] for c in ISLAND]
ys0 = [world(c)[1] for c in ISLAND]
CX, CY = sum(xs0) / len(xs0), sum(ys0) / len(ys0)
OCCUPIED = {}
MAINS = []
TRIBES = [
    (RED_C, 150, village, ["Leader", "Warrior"]),
    (BLUE_C, 30, city, ["Leader", "Warrior", "Warrior"]),
    (PURPLE_C, 270, village, ["Warrior", "Warrior"]),
]


def projection(c, angle):
    x, y = world(c)
    return (x - CX) * math.cos(math.radians(angle)) + (y - CY) * math.sin(math.radians(angle))


def legal_site(c):
    return c in FOODS and c not in OCCUPIED and all(hex_dist(c, m) >= 2 for m in MAINS) and all(hex_dist(c, o) >= 1 for o in OCCUPIED)


for colour, angle, main_kind, units in TRIBES:
    main = max((c for c in FOODS if legal_site(c) and all(hex_dist(c, o) >= 2 for o in OCCUPIED)), key=lambda c: projection(c, angle) * 0.75 + random.uniform(0, 1.2))
    MAINS.append(main)
    OCCUPIED[main] = (as_player(colour, main_kind), 1.25 if main_kind is city else 1.0)
    second = max((c for c in FOODS if hex_dist(c, main) == 2 and legal_site(c)), key=lambda c: projection(c, angle) + random.uniform(0, 1.0))
    OCCUPIED[second] = (as_player(colour, settlement), 0.75)
    tame = [c for c in PASSABLE if ISLAND[c][2] in ("Herds", "Grains") and c not in OCCUPIED and min(hex_dist(c, main), hex_dist(c, second)) == 1]
    if tame:
        c = tame[0]
        OCCUPIED[c] = (as_player(colour, field if ISLAND[c][2] == "Grains" else pen), 0.95)
    spots = sorted((c for c in PASSABLE if c not in OCCUPIED and 1 <= hex_dist(c, main) <= 3), key=lambda c: -projection(c, angle) * 0.3 + random.uniform(0, 1.5))
    for kind, c in zip(units + ["Human"], spots):
        OCCUPIED[c] = (as_player(colour, lone(kind, kind == "Human")), 0.7)
print("TRIBES", MAINS, len(ISLAND), {k: list(CELLS.values()).count(k) for k in set(CELLS.values())})
if os.environ.get("LAYOUT_ONLY"):
    rs = [c[1] for c in ISLAND]
    qs = [c[0] for c in ISLAND]
    for r in range(min(rs), max(rs) + 1):
        row = " " * (r - min(rs))
        for q in range(min(qs) - 10, max(qs) + 1):
            c = (q, r)
            if c in ISLAND:
                letter = {"Mountain Belt": "^", "Tundra": "u", "Taiga": "a", "Forest": "f", "Jungle": "j", "Meadows": "m", "Shrublands": "s", "Highlands": "h", "Wetlands": "w"}[ISLAND[c][0]]
                row += (letter.upper() if c in OCCUPIED else letter) + " "
            elif any((q + dq, r) in ISLAND for dq in range(-12, 1)) and any((q + dq, r) in ISLAND for dq in range(0, 12)):
                row += ". "
            elif q >= min(qs) - 10 + 0:
                row += "  "
        print(row)
    sys.exit(0)


def mountain_belt_props(t):
    for x, y, s, h in [(-0.25, 0.2, 0.55, 1.3), (0.35, 0.3, 0.45, 1.05), (0.05, -0.3, 0.42, 0.85), (-0.55, -0.25, 0.3, 0.65), (0.6, -0.2, 0.28, 0.6), (-0.1, 0.65, 0.3, 0.7)]:
        (px, py), z = t.at(x, y)
        rot = random.random()
        s *= K * 0.85
        prism(6, s, 0, z - 0.03, z + s * h * 1.6, mat(P["peak"]), (px, py), rot)
        prism(6, s * 0.32, 0, z + s * h * 1.6 * 0.68, z + s * h * 1.6 + 0.004, mat(P["snow"]), (px, py), rot)
    for x, y in t.scatter(10, 0.2, 0.85):
        rock(t, x, y, random.uniform(0.06, 0.12))


def extras(t, bottom, land):
    if bottom == "Mountain" and land != "Mountain Belt":
        (px, py), z = t.at(0.45, 0.5)
        prism(6, 0.45, 0, z - 0.03, z + 0.75, mat(P["peak"]), (px, py), 0.3)
        prism(6, 0.15, 0, z + 0.5, z + 0.755, mat(P["snow"]), (px, py), 0.3)
        prism(5, 0.3, 0, z - 0.03, z + 0.45, mat(P["rock"]), (px + 0.3, py - 0.12), 0.9)
    if bottom == "Waterbody" and land != "Wetlands":
        pond(t, -0.45, 0.5, 0.32)
    if bottom == "Herds":
        for wx, wy, a, c in [(-0.8, 0.8, 0.4, "#7a5a3a"), (-0.45, 1.0, 2.6, "#5a4030"), (0.85, 0.7, -0.8, "#7a5a3a")]:
            animal(t, wx, wy, a, c)


BIG = 1.35
GROUND_KEY = {"Mountain Belt": "mountain_belt", "Tundra": "tundra", "Jungle": "jungle", "Taiga": "taiga", "Meadows": "meadows", "Forest": "forest", "Highlands": "highlands", "Wetlands": "wetlands", "Shrublands": "shrublands"}
PROPS["Meadows"] = meadows
PROPS["Taiga"] = lambda t: land_props(t, "Taiga")
PROPS["Tundra"] = lambda t: land_props(t, "Tundra")
PROPS["Jungle"] = lambda t: land_props(t, "Jungle")
PROPS["Mountain Belt"] = mountain_belt_props
exec(open(os.path.join(_dir, "terrain_new.py"), encoding="utf-8").read())
for (q, r), (land, work, bottom, effects) in ISLAND.items():
    cx, cy = centre(q, r)
    sea_dirs = [world_dir(dq, dr) for dq, dr in DIRS if (q + dq, r + dr) not in ISLAND]
    base_cls = HillTile if land == "Highlands" else Tile
    if base_cls is Tile:
        class Plain(Tile):
            pass
        base_cls = Plain
    cls = make_island_tile(base_cls, sea_dirs)
    t = cls(cx, cy, P[GROUND_KEY[land]], P["amp"] * AMP[land])
    if land == "Tundra":
        surf = [ob for ob in scene.objects if ob.name.startswith("surface")][-1]
        surf.data.materials.append(mat(P["snow"], 0.6))
        surf.data.materials.append(mat("#cfd3d2", 0.7))
        base_i = len(surf.data.materials) - 2
        for poly in surf.data.polygons:
            if poly.material_index != 0:
                continue
            c = poly.center
            n = noise.noise(Vector((c.x * 0.95, c.y * 0.95, 13.0))) + 0.35 * noise.noise(Vector((c.x * 3.5, c.y * 3.5, 4.0)))
            if n > 0.28:
                poly.material_index = base_i
            elif n > 0.18:
                poly.material_index = base_i + 1
    occupied = (q, r) in OCCUPIED
    sc = 1.0 if occupied else BIG
    PLAQUE_Y = -0.86 if occupied else -0.6
    CLEARING = (0.0, 0.35, OCCUPIED[(q, r)][1] if occupied else 0.0)
    hw0, hh0 = plaque_size(effects)
    KEEP_OUT[:] = [hw0 * sc, hh0 * sc]
    PROPS[land](t)
    extras(t, bottom, land)
    if land != "Mountain Belt":
        scaled_plaque(t, BOTTOM[bottom], WORK[work], effects, sc)
    if occupied:
        OCCUPIED[(q, r)][0](t)
for q, r in SEA:
    sea_tile(q, r)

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
xs = [centre(q, r)[0] for q, r in ISLAND]
ys = [centre(q, r)[1] for q, r in ISLAND]
mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
bpy.ops.object.camera_add(location=(mx, my - 2.2 - 34.5, 32.0), rotation=(math.radians(47), 0, 0))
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

THATCH, WALL, HIDE2, STONE2 = "#c9a85a", "#a0825a", "#c2a27a", "#9a958c"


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


def drying_rack(t, wx, wy):
    for post_x in (wx, wx + 0.2):
        limb((t.cx + post_x, t.cy + wy, ground(t, post_x, wy)), (t.cx + post_x, t.cy + wy, ground(t, post_x, wy) + 0.2), 0.01, WOOD, 4)
    limb((t.cx + wx, t.cy + wy, ground(t, wx, wy) + 0.19), (t.cx + wx + 0.2, t.cy + wy, ground(t, wx + 0.2, wy) + 0.19), 0.01, WOOD, 4)
    for k in range(3):
        o = prism(4, 0.03, 0.03, 0, 0.1, mat("#8e3b2a", 0.7), (t.cx + wx + 0.04 + 0.06 * k, t.cy + wy), 0.78)
        o.location.z = ground(t, wx + 0.02, wy) + 0.08


def fence(t, cx, cy, r, posts):
    for k in range(posts):
        a = 2 * math.pi * k / posts
        wx, wy = cx + r * math.cos(a), cy + 0.75 * r * math.sin(a)
        z = ground(t, wx, wy)
        limb((t.cx + wx, t.cy + wy, z - 0.02), (t.cx + wx, t.cy + wy, z + 0.16), 0.012, WOOD, 4)
        a2 = 2 * math.pi * (k + 1) / posts
        wx2, wy2 = cx + r * math.cos(a2), cy + 0.75 * r * math.sin(a2)
        z2 = ground(t, wx2, wy2)
        for hh in (0.07, 0.14):
            limb((t.cx + wx, t.cy + wy, z + hh), (t.cx + wx2, t.cy + wy2, z2 + hh), 0.008, WOOD, 4)


def grain_row(t, wy, half):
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

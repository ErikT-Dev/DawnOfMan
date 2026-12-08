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



def mountain_belt_props(t):
    for x, y, s, h in [(-0.25, 0.2, 0.55, 1.3), (0.35, 0.3, 0.45, 1.05), (0.05, -0.3, 0.42, 0.85), (-0.55, -0.25, 0.3, 0.65), (0.6, -0.2, 0.28, 0.6), (-0.1, 0.65, 0.3, 0.7)]:
        (px, py), z = t.at(x, y)
        rot = random.random()
        s *= K * 0.85
        prism(6, s, 0, z - 0.03, z + s * h * 1.6, mat(P["peak"]), (px, py), rot)
        prism(6, s * 0.32, 0, z + s * h * 1.6 * 0.68, z + s * h * 1.6 + 0.004, mat(P["snow"]), (px, py), rot)
    for x, y in t.scatter(10, 0.2, 0.85):
        rock(t, x, y, random.uniform(0.06, 0.12))



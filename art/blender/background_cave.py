PAINTINGS = ARGS[4]
WALL_DEPTH = 6.2
CAMERA_HEIGHT = 0.8
set_up_camera(CAMERA_HEIGHT, 0.6)
sky([(0.0, "#120c08"), (1.0, "#120c08")])


def wall_height(fraction_down):
    return CAMERA_HEIGHT + (0.6 - fraction_down) * WALL_DEPTH * FRAME_RATIO * 9 / 16


def painted_wall():
    bm = bmesh.new()
    rows, columns = 62, 104
    grid = []
    for r in range(rows):
        row = []
        for c in range(columns):
            f, down = -0.06 + 1.12 * c / (columns - 1), -0.08 + 1.16 * r / (rows - 1)
            jitter_x, jitter_z = random.uniform(-0.022, 0.022), random.uniform(-0.022, 0.022)
            x, z = across(f, WALL_DEPTH) + jitter_x, wall_height(down) + jitter_z
            bulge = 0.34 * noise.noise(Vector((x * 0.55, z * 0.55, 4.0))) + 0.13 * noise.noise(Vector((x * 1.9, z * 1.9, 9.0)))
            crease = 0.12 * max(0.0, 0.16 - abs(noise.noise(Vector((x * 0.6, z * 0.9, 17.0))))) / 0.16
            row.append(bm.verts.new((x, WALL_DEPTH - bulge + crease + random.uniform(-0.012, 0.012), z)))
        grid.append(row)
    for r in range(rows - 1):
        for c in range(columns - 1):
            a, b, d, e = grid[r][c], grid[r][c + 1], grid[r + 1][c + 1], grid[r + 1][c]
            for face in (((a, d, b), (a, e, d)) if random.random() < 0.5 else ((a, e, b), (b, e, d))):
                bm.faces.new(face)
    stones = ["#c9b79a", "#bfac8e", "#d2c2a6", "#b5a183"]
    wall = link("wall", bm, mat(stones[0], 0.95))
    for shade in stones[1:]:
        wall.data.materials.append(mat(shade, 0.95))
    for poly in wall.data.polygons:
        c = poly.center
        n = noise.noise(Vector((c.x * 0.7, c.z * 1.3, 2.0))) + random.uniform(-0.18, 0.18)
        poly.material_index = 3 if n < -0.22 else 1 if n < 0 else 2 if n > 0.24 else 0
    places = wall.data.uv_layers.new(name="screen")
    for loop in wall.data.loops:
        p = wall.data.vertices[loop.vertex_index].co
        places.data[loop.index].uv = (0.5 + p.x / (p.y * FRAME_RATIO), 1 - (0.6 - (p.z - CAMERA_HEIGHT) / (p.y * FRAME_RATIO * 9 / 16)))
    picture = bpy.data.images.load(PAINTINGS)
    for slot in wall.material_slots:
        nodes, links = slot.material.node_tree.nodes, slot.material.node_tree.links
        shader = nodes["Principled BSDF"]
        image = nodes.new("ShaderNodeTexImage")
        image.image = picture
        image.extension = "CLIP"
        mix = nodes.new("ShaderNodeMix")
        mix.data_type = "RGBA"
        mix.inputs["A"].default_value = shader.inputs["Base Color"].default_value
        strength = nodes.new("ShaderNodeMath")
        strength.operation = "MULTIPLY"
        strength.inputs[1].default_value = 0.92
        links.new(image.outputs["Alpha"], strength.inputs[0])
        links.new(strength.outputs[0], mix.inputs["Factor"])
        links.new(image.outputs["Color"], mix.inputs["B"])
        links.new(mix.outputs["Result"], shader.inputs["Base Color"])


painted_wall()
t = Land("#7a6248", 0.1)
FIRES = [(across(0.05, 4.4), 4.4), (across(0.95, 4.6), 4.6)]
bonfire(t, *FIRES[0], 0.85, 34)
bonfire(t, *FIRES[1], 0.85, 34)
for f, d, up, power in ((0.27, 5.0, 1.3, 24), (0.73, 5.0, 1.3, 24), (0.08, 4.6, 2.2, 26), (0.92, 4.6, 2.2, 26), (0.5, 4.2, 1.2, 9)):
    lamp((across(f, d), d, up), "#ffc08a", power, 0.4)
for kind, f, d, sitting in (("Person", 0.105, 4.7, True), ("Person", 0.012, 4.75, True), ("Person", 0.905, 4.9, True), ("Leader", 0.985, 5.1, False)):
    x = across(f, d)
    fx, fy = FIRES[0] if f < 0.5 else FIRES[1]
    person(t, kind, x, d, facing(x, d, fx, fy - 0.4), PLAYERS["Red"], sitting, size=1.05)
for _ in range(46):
    d = random.uniform(3.2, 5.8)
    f = random.uniform(-0.02, 1.02)
    if all(math.hypot(across(f, d) - x, d - y) > 0.5 for x, y in FIRES):
        rock(t, across(f, d), d, random.uniform(0.03, 0.13))
for _ in range(34):
    f = random.uniform(-0.02, 1.02)
    if 0.24 < f < 0.76:
        continue
    d = random.uniform(4.6, 5.6)
    top = CAMERA_HEIGHT + 0.62 * d * FRAME_RATIO * 9 / 16
    prism(6, random.uniform(0.05, 0.12), 0.0, top + 0.25, top - random.uniform(0.0, 0.16), mat("#8a6d4c"), (across(f, d), d), random.random())

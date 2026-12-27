LENS = 35.0
FRAME_RATIO = 36.0 / LENS
RED = PLAYERS["Red"]


def across(fraction, depth):
    return (fraction - 0.5) * depth * FRAME_RATIO


def set_up_camera(height, horizon):
    data = bpy.data.cameras.new("camera")
    data.lens = LENS
    data.shift_y = -(0.5 - horizon) * 9 / 16
    data.clip_end = 2000
    camera = bpy.data.objects.new("camera", data)
    camera.location = (0, 0, height)
    camera.rotation_euler = (math.pi / 2, 0, 0)
    scene.collection.objects.link(camera)
    scene.camera = camera


def glowing(name, colour, strength):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    nodes = material.node_tree.nodes
    nodes.remove(nodes["Principled BSDF"])
    glow = nodes.new("ShaderNodeEmission")
    glow.inputs["Color"].default_value = (*lin(colour), 1)
    glow.inputs["Strength"].default_value = strength
    material.node_tree.links.new(glow.outputs[0], nodes["Material Output"].inputs[0])
    return material


def lamp(at, colour, power, radius=0.12):
    data = bpy.data.lights.new("lamp", "POINT")
    data.energy = power
    data.color = lin(colour)
    data.shadow_soft_size = radius
    lit = bpy.data.objects.new("lamp", data)
    lit.location = at
    scene.collection.objects.link(lit)
    return lit


def sunlight(direction, colour, strength, angle=2.0):
    data = bpy.data.lights.new("sunlight", "SUN")
    data.energy = strength
    data.color = lin(colour)
    data.angle = math.radians(angle)
    lit = bpy.data.objects.new("sunlight", data)
    lit.rotation_mode = "QUATERNION"
    lit.rotation_quaternion = Vector((0, 0, -1)).rotation_difference(-Vector(direction).normalized())
    scene.collection.objects.link(lit)


def sky(stops, glow_direction=None, glow_colour="#ffffff", glow_strength=0.0, glow_width=20.0):
    world = bpy.data.worlds.new("sky")
    scene.world = world
    world.use_nodes = True
    nodes, links = world.node_tree.nodes, world.node_tree.links
    place = nodes.new("ShaderNodeTexCoord")
    split = nodes.new("ShaderNodeSeparateXYZ")
    links.new(place.outputs["Generated"], split.inputs[0])
    ramp = nodes.new("ShaderNodeValToRGB")
    links.new(split.outputs["Z"], ramp.inputs[0])
    while len(ramp.color_ramp.elements) < len(stops):
        ramp.color_ramp.elements.new(0.5)
    for element, (height, colour) in zip(ramp.color_ramp.elements, stops):
        element.position = height
        element.color = (*lin(colour), 1)
    colour_out = ramp.outputs["Color"]
    if glow_direction is not None:
        dot = nodes.new("ShaderNodeVectorMath")
        dot.operation = "DOT_PRODUCT"
        dot.inputs[1].default_value = Vector(glow_direction).normalized()
        links.new(place.outputs["Generated"], dot.inputs[0])
        power = nodes.new("ShaderNodeMath")
        power.operation = "POWER"
        power.use_clamp = True
        power.inputs[1].default_value = glow_width
        links.new(dot.outputs["Value"], power.inputs[0])
        scale = nodes.new("ShaderNodeVectorMath")
        scale.operation = "SCALE"
        scale.inputs[0].default_value = [glow_strength * c for c in lin(glow_colour)]
        links.new(power.outputs[0], scale.inputs["Scale"])
        add = nodes.new("ShaderNodeVectorMath")
        add.operation = "ADD"
        links.new(colour_out, add.inputs[0])
        links.new(scale.outputs[0], add.inputs[1])
        colour_out = add.outputs[0]
    links.new(colour_out, nodes["Background"].inputs["Color"])


def stars(count, horizon_height, colour="#f3e6c8"):
    shades = [glowing(f"star{k}", colour, s) for k, s in enumerate((0.5, 1.0, 2.2))]
    for _ in range(count):
        depth = 900
        size = random.choice((0.45, 0.6, 0.6, 0.9, 1.2))
        f, up = random.uniform(0, 1), random.uniform(horizon_height, 0.32)
        if abs(f - 0.5) < 0.13:
            continue
        x, z = across(f, depth), up * depth
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=size, location=(x, depth, z))
        bpy.context.object.data.materials.append(random.choice(shades))


class Land:
    cx = 0.0
    cy = 0.0

    def __init__(self, ground, amp, lifts=(), channel=None):
        self.amp, self.lifts, self.channel = amp, lifts, channel
        self.surface(ground)

    def h(self, x, y):
        rough = self.amp * noise.noise(Vector((x * 0.35, y * 0.35, 3.0))) + 0.25 * self.amp * noise.noise(Vector((x * 1.4, y * 1.4, 8.0)))
        lift = sum(top * math.exp(-(((x - lx) / rx) ** 2 + ((y - ly) / ry) ** 2)) for lx, ly, rx, ry, top in self.lifts)
        cut = 0.0 if self.channel is None else self.channel(x, y)
        return rough + lift - cut

    def at(self, x, y):
        return (x, y), self.h(x, y)

    def surface(self, ground):
        bm = bmesh.new()
        rows, columns = 90, 110
        grid = []
        for r in range(rows):
            depth = 1.6 * (75 / 1.6) ** (r / (rows - 1))
            row = []
            for c in range(columns):
                x = across(-0.25 + 1.5 * (c + random.uniform(-0.28, 0.28)) / (columns - 1), depth)
                y = depth * random.uniform(0.991, 1.009)
                row.append(bm.verts.new((x, y, self.h(x, y))))
            grid.append(row)
        for r in range(rows - 1):
            for c in range(columns - 1):
                a, b, d, e = grid[r][c], grid[r][c + 1], grid[r + 1][c + 1], grid[r + 1][c]
                for face in (((a, b, d), (a, d, e)) if random.random() < 0.5 else ((a, b, e), (b, d, e))):
                    bm.faces.new(face)
        shades = [ground, shift(ground, 0.88), shift(ground, 1.12)]
        land = link("land", bm, mat(shades[0]))
        for shade in shades[1:]:
            land.data.materials.append(mat(shade))
        for poly in land.data.polygons:
            c = poly.center
            n = noise.noise(Vector((c.x * 0.9, c.y * 0.9, 5.0))) + random.uniform(-0.15, 0.15)
            poly.material_index = 1 if n < -0.15 else 2 if n > 0.2 else 0


def mountain_range(depth, height, seed, rock_colour, snow_colour, snow_from, peak_width, shape_at=lambda f: 1.0, base=-1.0):
    bm = bmesh.new()
    rows, columns, reach = 16, 120, height * 1.6
    grid = []
    for r in range(rows):
        v = r / (rows - 1)
        row = []
        for c in range(columns):
            f = -0.2 + 1.4 * c / (columns - 1)
            x = across(f, depth) + random.uniform(-0.3, 0.3) * depth * 0.01
            y = depth + reach * (v - 0.5) * 2
            ridge = 1 - abs(noise.noise(Vector((x / peak_width, y / peak_width, seed)))) * 2.1
            detail = 1 - abs(noise.noise(Vector((x / peak_width * 2.7, y / peak_width * 2.7, seed + 9)))) * 2
            slope = max(0.0, 1 - abs(v - 0.5) * 2) ** 0.8
            row.append(bm.verts.new((x, y, base + height * shape_at(f) * slope * max(0.05, 0.74 * ridge + 0.26 * detail))))
        grid.append(row)
    for r in range(rows - 1):
        for c in range(columns - 1):
            a, b, d, e = grid[r][c], grid[r][c + 1], grid[r + 1][c + 1], grid[r + 1][c]
            bm.faces.new((a, b, d))
            bm.faces.new((a, d, e))
    range_mesh = link("range", bm, mat(rock_colour))
    range_mesh.data.materials.append(mat(shift(rock_colour, 0.85)))
    range_mesh.data.materials.append(mat(snow_colour, 0.7))
    for poly in range_mesh.data.polygons:
        snowline = snow_from + 0.12 * height * noise.noise(Vector((poly.center.x / peak_width * 4, poly.center.y, 2.0)))
        poly.material_index = 2 if poly.center.z > snowline and poly.normal.z > 0.25 else random.choice((0, 0, 1))


def add_haze(colour, near, far, most):
    for material in bpy.data.materials:
        if not material.use_nodes or "Principled BSDF" not in material.node_tree.nodes:
            continue
        nodes, links = material.node_tree.nodes, material.node_tree.links
        view = nodes.new("ShaderNodeCameraData")
        spread = nodes.new("ShaderNodeMapRange")
        spread.interpolation_type = "SMOOTHSTEP"
        for name, value in (("From Min", near), ("From Max", far), ("To Min", 0.0), ("To Max", most)):
            spread.inputs[name].default_value = value
        links.new(view.outputs["View Distance"], spread.inputs["Value"])
        haze = nodes.new("ShaderNodeEmission")
        haze.inputs["Color"].default_value = (*lin(colour), 1)
        mix = nodes.new("ShaderNodeMixShader")
        links.new(spread.outputs["Result"], mix.inputs[0])
        links.new(nodes["Principled BSDF"].outputs[0], mix.inputs[1])
        links.new(haze.outputs[0], mix.inputs[2])
        links.new(mix.outputs[0], nodes["Material Output"].inputs[0])


def person(t, kind, x, y, turn, colour, sitting=False, weapon="club", size=1.0):
    figure_group = figure(kind, colour, sitting, with_base=False, weapon=weapon)
    figure_group.location = (x, y, t.h(x, y) - (0.046 if not sitting else 0.02))
    figure_group.rotation_euler = (0, 0, turn)
    figure_group.scale = [size * s for s in figure_group.scale]
    return figure_group


def facing(x, y, target_x, target_y):
    return math.atan2(target_y - y, target_x - x) + math.pi / 2


def bonfire(t, x, y, s, power):
    z = t.h(x, y)
    for k in range(9):
        a = 2 * math.pi * k / 9
        ball((x + 0.17 * s * math.cos(a), y + 0.17 * s * math.sin(a), z + 0.02), 0.045 * s, STONE2, 0.7, 0.9)
    for k in range(5):
        a = 2 * math.pi * k / 5 + 0.4
        limb((x + 0.13 * s * math.cos(a), y + 0.13 * s * math.sin(a), z + 0.01), (x, y, z + 0.14 * s), 0.018 * s, "#3a2618", 5)
    outer, inner = glowing("flame", "#f58220", 1.25), glowing("flame_core", "#ffd36a", 1.4)
    for dx, dy, r, height, material in ((0, 0.03, 0.09, 0.42, outer), (0.05, 0, 0.06, 0.29, outer), (-0.055, 0.01, 0.055, 0.25, outer),
                                        (0.0, -0.05, 0.05, 0.22, inner), (0.03, -0.06, 0.03, 0.14, inner)):
        prism(5, r * s, 0.0, z + 0.03, z + height * s, material, (x + dx * s, y + dy * s), random.random() * 3)
    for _ in range(12):
        a, rise = random.uniform(0, 2 * math.pi), random.uniform(0.45, 1.3)
        o = ball((x + 0.12 * rise * s * math.cos(a), y + 0.12 * rise * s * math.sin(a), z + rise * s), random.uniform(0.004, 0.008) * s, "#ffffff")
        o.data.materials[0] = outer
    lamp((x, y - 0.05, z + 0.35 * s), "#ff9a4a", power, 0.09 * s)


def ellipsoid(at, radii, colour, turn=0.0, tilt=0.0, jitter=0.05, detail=2):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=detail, radius=1, location=at)
    o = bpy.context.object
    for v in o.data.vertices:
        v.co *= random.uniform(1 - jitter, 1 + jitter)
    o.scale = radii
    o.rotation_euler = (0, tilt, turn)
    o.data.materials.append(mat(colour, 0.95))
    return o


def curve_of_limbs(points, r0, r1, colour, sides=6):
    n = len(points) - 1
    for k, (a, b) in enumerate(zip(points, points[1:])):
        r = r0 + (r1 - r0) * k / n
        limb(a, b, r, colour, sides)
        ball(b, r * 0.98, colour)


def mammoth(t, x, y, turn, s, stride=0.0):
    z = t.h(x, y)
    c, d = math.cos(turn), math.sin(turn)
    coat, dark, ivory = "#7a4f33", "#5a3a26", "#efe4cc"

    def spot(forward, side, up):
        return (x + s * (forward * c - side * d), y + s * (forward * d + side * c), z + s * up)

    ellipsoid(spot(-0.05, 0, 0.78), (0.52 * s, 0.31 * s, 0.33 * s), coat, turn, 0.12)
    ellipsoid(spot(0.2, 0, 0.93), (0.27 * s, 0.25 * s, 0.27 * s), coat, turn)
    ellipsoid(spot(-0.02, 0, 0.6), (0.45 * s, 0.32 * s, 0.24 * s), dark, turn)
    ellipsoid(spot(0.53, 0, 0.98), (0.2 * s, 0.19 * s, 0.24 * s), coat, turn)
    ellipsoid(spot(0.5, 0, 1.18), (0.13 * s, 0.13 * s, 0.13 * s), dark, turn)
    for side, forward, swing in ((0.16, 0.26, stride), (-0.16, 0.26, -stride), (0.16, -0.33, -stride), (-0.16, -0.33, stride)):
        limb(spot(forward, side, 0.62), spot(forward + swing * 0.5, side, 0.3), 0.115 * s, dark, 8)
        limb(spot(forward + swing * 0.5, side, 0.34), spot(forward + swing, side, 0.0), 0.095 * s, dark, 8)
    for k in range(26):
        a = 2 * math.pi * k / 26
        px, py, pz = spot(-0.03 + 0.42 * math.cos(a), 0.29 * math.sin(a), 0.62)
        prism(4, 0.075 * s, 0.0, pz, pz - random.uniform(0.2, 0.34) * s, mat(random.choice((coat, dark))), (px, py), random.random())
    curve_of_limbs([spot(0.67, 0, 0.95), spot(0.78, 0, 0.75), spot(0.81, 0, 0.5), spot(0.8, 0, 0.28), spot(0.88, 0, 0.16)], 0.085 * s, 0.04 * s, coat)
    for side in (-1, 1):
        curve_of_limbs([spot(0.64, side * 0.1, 0.82), spot(0.8, side * 0.17, 0.6), spot(1.0, side * 0.2, 0.48), spot(1.2, side * 0.15, 0.53), spot(1.3, side * 0.07, 0.68)], 0.04 * s, 0.018 * s, ivory)
        ellipsoid(spot(0.46, side * 0.2, 0.98), (0.05 * s, 0.035 * s, 0.1 * s), dark, turn)
    curve_of_limbs([spot(-0.55, 0, 0.85), spot(-0.63, 0, 0.65), spot(-0.64, 0, 0.48)], 0.028 * s, 0.018 * s, dark, 5)


def grass(t, count, near, far, s=1.0, keep_out=()):
    for _ in range(count):
        depth = near * (far / near) ** random.random()
        x = across(random.uniform(-0.03, 1.03), depth)
        if all(math.hypot(x - kx, depth - ky) > kr for kx, ky, kr in keep_out):
            grass_tuft(t, x, depth, s * random.uniform(0.7, 1.2))


def render_background(path, width, samples):
    scene.render.engine = "CYCLES"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 4
    scene.render.resolution_x, scene.render.resolution_y = width, width * 9 // 16
    scene.view_settings.view_transform = VIEW
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)


VIEW = "Standard"

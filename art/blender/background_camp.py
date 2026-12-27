set_up_camera(1.25, 0.36)
sky([(0.0, "#5b3a3a"), (0.06, "#3d2c40"), (0.16, "#1f1d33"), (0.4, "#0d0f1f")], (-0.5, 1, 0.0), "#a8522c", 0.35, 14)
stars(260, 0.1)
MOON = (across(0.93, 800), 800, 134)
bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=20, radius=17, location=MOON)
bpy.context.object.scale.x = 0.92
bpy.context.object.data.materials.append(glowing("moon", "#f4e8cc", 0.95))
sunlight((0.6, 0.1, 0.75), "#a9bdf0", 1.0)
P.update(grass="#5c6a34")
FIRES = [(across(0.062, 4.9), 4.9), (across(0.945, 5.2), 5.2)]
t = Land("#6c7a42", 0.16)
mountain_range(95, 23, 4.0, "#5c5a6e", "#aab0c8", 13, 17)
mountain_range(60, 8, 7.5, "#3c4048", "#8c94a8", 30, 9)

bonfire(t, *FIRES[0], 1.0, 26)
bonfire(t, *FIRES[1], 1.0, 26)

for f, d, s in ((0.07, 7.4, 2.9), (0.2, 8.6, 2.6), (0.93, 8.0, 3.0), (0.81, 8.8, 2.5), (0.34, 10.5, 2.5), (0.66, 10.8, 2.6)):
    tent(t, across(f, d), d, s)

for kind, f, d, colour, sitting in (("Person", 0.012, 5.0, "Red", True), ("Person", 0.108, 5.15, "Red", True), ("Warrior", 0.135, 5.7, "Red", False),
                                    ("Person", 0.985, 5.1, "Red", True), ("Person", 0.9, 5.3, "Red", True), ("Leader", 0.915, 6.1, "Red", False)):
    x = across(f, d)
    fx, fy = FIRES[0] if f < 0.5 else FIRES[1]
    turn = facing(x, d, fx, fy - 0.5)
    person(t, kind, x, d, turn, PLAYERS[colour], sitting, size=1.15)

totem(t, across(0.865, 7.2), 7.2)
drying_rack(t, across(0.165, 6.4), 6.4)
for _ in range(70):
    d = random.uniform(13, 34)
    pine(t, across(random.uniform(-0.05, 1.05), d), d, random.uniform(2.6, 4.4))
grass(t, 420, 2.9, 11, 1.1, [(x, y, 0.45) for x, y in FIRES])
for f, d, s in ((0.17, 4.2, 0.12), (0.84, 4.5, 0.14), (0.03, 3.7, 0.08), (0.96, 3.9, 0.09), (0.45, 3.6, 0.1)):
    rock(t, across(f, d), d, s)
add_haze("#2c2940", 9, 90, 0.75)

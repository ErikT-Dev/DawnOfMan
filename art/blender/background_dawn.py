SUN = (across(0.075, 100), 100, 15.0)
set_up_camera(1.5, 0.4)
sky([(0.0, "#d98f5c"), (0.07, "#b06a56"), (0.15, "#5a3f56"), (0.3, "#2a2842")], SUN, "#ffb050", 0.9, 26)
stars(70, 0.2)
sunlight((SUN[0] * 1.0, 60, 16), "#ffb878", 3.2)
P.update(grass="#8a8a3c")


def river(x, y):
    centre = 1.2 * math.sin(y * 0.16) + 0.5
    return 0.75 * math.exp(-((x - centre) / (0.8 + 0.05 * y)) ** 2)


t = Land("#8c8a48", 0.2, [(across(0.97, 5.5), 5.7, 1.3, 1.2, 0.75)], river)
bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 90, -0.42))
bpy.context.object.data.materials.append(mat("#6f93a0", 0.12))
mountain_range(110, 27, 21.0, "#6a5560", "#e0bfb0", 14, 19)
mountain_range(62, 9, 3.3, "#6a5a4c", "#e0c8b4", 30, 10)

bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=7.5, location=[v * 6 for v in SUN])
bpy.context.object.scale = (3, 3, 3)
bpy.context.object.data.materials.append(glowing("sun", "#ffe2a0", 1.6))

for f, d, turn, s, stride in ((0.055, 8.0, -0.95, 1.4, 0.1), (0.165, 9.2, -0.5, 0.8, -0.1), (0.19, 12.5, -0.3, 1.3, 0.1), (0.08, 14.5, 0.1, 1.25, -0.1), (0.36, 15.0, 0.1, 1.3, 0.1)):
    mammoth(t, across(f, d), d, turn, s, stride)

for kind, f, d, turn, weapon in (("Leader", 0.945, 4.9, -2.7, "club"), ("Warrior", 0.985, 5.5, -2.0, "axe"), ("Warrior", 0.895, 5.7, -1.9, "club")):
    person(t, kind, across(f, d), d, turn, PLAYERS["Red"], False, weapon, 1.25)
for f, d, s in ((0.99, 4.3, 0.24), (0.9, 4.5, 0.17), (0.86, 5.0, 0.13), (0.94, 4.1, 0.12), (0.04, 4.2, 0.16), (0.13, 4.6, 0.1)):
    rock(t, across(f, d), d, s)
for f, d, h in ((0.985, 8.0, 4.8), (0.93, 9.5, 5.0), (0.87, 11.0, 4.6), (1.03, 7.0, 5.0), (0.8, 13.0, 4.2)):
    pine(t, across(f, d), d, h)
for _ in range(60):
    d = random.uniform(16, 40)
    f = random.uniform(0.45, 1.1) if random.random() < 0.75 else random.uniform(-0.1, 0.45)
    if abs(across(f, d) - 1.2 * math.sin(d * 0.16) - 0.5) > 3.5:
        pine(t, across(f, d), d, random.uniform(2.6, 4.2))
grass(t, 480, 3.2, 14, 1.2)
sunlight((-0.35, -1, 0.7), "#c9a2b8", 0.9, 30)
add_haze("#a96f62", 9, 105, 0.74)

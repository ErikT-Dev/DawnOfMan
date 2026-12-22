import bpy, math, os, random
from mathutils import Matrix

KEPT_MATERIALS = ("tribe",)
TRIBE_PREVIEW_COLOUR = "#b5462f"
CLIENT_TILE_TOP = 0.1
PREVIEW_SIZE = (480, 360)
PREVIEW_TILT = math.radians(47)
PREVIEW_DISTANCE = 6.0
PREVIEW_FRAME = 2.7


def principled(name, colour, rough=0.9):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    shader = material.node_tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = (*lin(colour), 1)
    shader.inputs["Roughness"].default_value = rough
    return material


def tribe_material():
    found = bpy.data.materials.get("tribe")
    return found if found is not None else principled("tribe", TRIBE_PREVIEW_COLOUR)


def palette_material():
    found = bpy.data.materials.get("palette")
    if found is not None:
        return found
    material = principled("palette", "#ffffff")
    nodes = material.node_tree.nodes
    painted = nodes.new("ShaderNodeVertexColor")
    painted.layer_name = "Color"
    material.node_tree.links.new(painted.outputs["Color"], nodes["Principled BSDF"].inputs["Base Color"])
    return material


def colour_of(material):
    if material is None:
        return (1.0, 0.0, 1.0, 1.0)
    return tuple(material.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value)


def paint_with_palette(part, palette):
    mesh = part.data
    slots = [slot.material for slot in part.material_slots] or [None]
    kept = [m for m in dict.fromkeys(slots) if m is not None and m.name in KEPT_MATERIALS]
    painted = mesh.color_attributes.new("Color", "BYTE_COLOR", "CORNER")
    new_slots = [palette, *kept]
    new_indices = []
    for poly in mesh.polygons:
        material = slots[min(poly.material_index, len(slots) - 1)]
        for loop in poly.loop_indices:
            painted.data[loop].color = colour_of(material)
        new_indices.append(new_slots.index(material) if material in kept else 0)
    mesh.materials.clear()
    for material in new_slots:
        mesh.materials.append(material)
    for poly, index in zip(mesh.polygons, new_indices):
        poly.material_index = index


def bake_transform(part, placement):
    transform = placement @ part.matrix_basis
    part.data.transform(transform)
    if transform.determinant() < 0:
        part.data.flip_normals()
    part.matrix_basis = Matrix.Identity(4)


def join_model(name, parts, placement):
    palette = palette_material()
    for part in parts:
        bake_transform(part, placement)
        paint_with_palette(part, palette)
    with bpy.context.temp_override(active_object=parts[0], selected_editable_objects=parts):
        bpy.ops.object.join()
    model = parts[0]
    model.name = name
    model.data.name = name
    return model


def build_model(name, build, placement):
    before = set(scene.objects)
    random.seed(name)
    build()
    parts = [o for o in scene.objects if o not in before and o.type == "MESH"]
    return join_model(name, parts, placement)


def set_up_preview_stage():
    world = bpy.data.worlds.new("preview")
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (*lin(P["world"]), 1)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.85
    bpy.ops.object.light_add(type="SUN", rotation=tuple(math.radians(a) for a in P["sun_rot"]))
    sun = bpy.context.object.data
    sun.energy = P["sun"]
    sun.angle = math.radians(6)
    sun.color = P["sun_color"]
    height = PREVIEW_DISTANCE * math.cos(PREVIEW_TILT)
    bpy.ops.object.camera_add(location=(0, -PREVIEW_DISTANCE * math.sin(PREVIEW_TILT), height), rotation=(PREVIEW_TILT, 0, 0))
    camera = bpy.context.object
    camera.data.type = "ORTHO"
    camera.data.ortho_scale = PREVIEW_FRAME
    scene.camera = camera
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x, scene.render.resolution_y = PREVIEW_SIZE
    scene.view_settings.view_transform = "Standard"


def aim_preview_camera(frame, height):
    camera = scene.camera
    camera.data.ortho_scale = frame
    camera.location = (0, -PREVIEW_DISTANCE * math.sin(PREVIEW_TILT), PREVIEW_DISTANCE * math.cos(PREVIEW_TILT) + height)


def render_preview(model, models, folder):
    for other in models:
        other.hide_render = other is not model
    scene.render.filepath = os.path.join(folder, f"{model.name}.png")
    bpy.ops.render.render(write_still=True)


def export_group(models, path):
    for o in scene.objects:
        o.select_set(o in models)
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True, export_normals=False,
                              export_texcoords=False, export_vertex_color="MATERIAL", export_yup=True,
                              export_apply=True, export_extras=False)

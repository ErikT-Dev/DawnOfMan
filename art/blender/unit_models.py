UNIT_SIZE_ON_THE_MAP = 1.6
UNIT_PLACEMENT = Matrix.Scale(UNIT_SIZE_ON_THE_MAP / K, 4)
UNIT_PREVIEW_FRAME = 1.28
UNIT_PREVIEW_AIM = 0.27
TRIBE_SHADES = (TRIBE_PREVIEW_COLOUR, shift(TRIBE_PREVIEW_COLOUR, 0.6))


def is_tribe_shade(material):
    return material is not None and material.name.split(".")[0] in TRIBE_SHADES


def free_from_parents(parts):
    bpy.context.view_layer.update()
    for part in parts:
        world = part.matrix_world.copy()
        part.parent = None
        part.matrix_basis = world


def put_on_tribe_material(part):
    for slot in part.material_slots:
        if is_tribe_shade(slot.material):
            slot.material = tribe_material()


def unit(kind, sitting):
    def build():
        before = set(scene.objects)
        piece(kind, TRIBE_PREVIEW_COLOUR, sitting)
        added = [o for o in scene.objects if o not in before]
        parts = [o for o in added if o.type == "MESH"]
        free_from_parents(parts)
        for part in parts:
            put_on_tribe_material(part)
        for empty in (o for o in added if o.type != "MESH"):
            bpy.data.objects.remove(empty)
    return build


UNIT_MODELS = {
    f"{kind.lower()}{'-tapped' if sitting else ''}": unit(kind, sitting)
    for kind in ("Human", "Warrior", "Leader")
    for sitting in (False, True)
}

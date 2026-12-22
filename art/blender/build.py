import os, sys

ART_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(ART_DIR))
for part in ("island_base.py", "units_lib.py", "terrain_lib.py", "terrain_new.py", "settlements_lib.py", "pipeline.py", "tile_models.py", "unit_models.py", "settlement_models.py"):
    exec(open(os.path.join(ART_DIR, part), encoding="utf-8").read())

MODELS_DIR = os.path.join(ROOT, "public", "models")
PREVIEWS_DIR = os.path.join(ROOT, "harness", "screens", "models")
MODEL_GROUPS = {
    "tiles": (TILE_MODELS, TILE_PLACEMENT, PREVIEW_FRAME, 0.0),
    "units": (UNIT_MODELS, UNIT_PLACEMENT, UNIT_PREVIEW_FRAME, UNIT_PREVIEW_AIM),
    "settlements": (SETTLEMENT_MODELS, SETTLEMENT_PLACEMENT, SETTLEMENT_PREVIEW_FRAME, SETTLEMENT_PREVIEW_AIM),
}


def groups_asked_for(asked):
    if asked == "all":
        return list(MODEL_GROUPS)
    if asked not in MODEL_GROUPS:
        raise SystemExit(f"Unknown group {asked!r}: give one of {', '.join(MODEL_GROUPS)} or all.")
    return [asked]


def build_group(group):
    builders, placement, frame, aim = MODEL_GROUPS[group]
    aim_preview_camera(frame, aim)
    models = [build_model(name, build, placement) for name, build in builders.items()]
    for model in models:
        render_preview(model, models, PREVIEWS_DIR)
    export_group(models, os.path.join(MODELS_DIR, f"{group}.glb"))
    for model in models:
        bpy.data.objects.remove(model)


os.makedirs(MODELS_DIR, exist_ok=True)
os.makedirs(PREVIEWS_DIR, exist_ok=True)
set_up_preview_stage()
for group in groups_asked_for(ARGS[0] if ARGS else "all"):
    build_group(group)

import os, sys

ART_DIR = os.path.dirname(os.path.abspath(__file__))
for part in ("island_base.py", "units_lib.py", "terrain_lib.py", "terrain_new.py", "settlements_lib.py"):
    exec(open(os.path.join(ART_DIR, part), encoding="utf-8").read())
exec(open(os.path.join(ART_DIR, "background_parts.py"), encoding="utf-8").read())

OUT_FILE, SCENE_NAME, WIDTH, SAMPLES = ARGS[0], ARGS[1], int(ARGS[2]), int(ARGS[3])
random.seed(SCENE_NAME)
exec(open(os.path.join(ART_DIR, f"background_{SCENE_NAME}.py"), encoding="utf-8").read())
render_background(OUT_FILE, WIDTH, SAMPLES)

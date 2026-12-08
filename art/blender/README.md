# Blender scripts

The scripts that drew the approved map design (`docs/design/map/`, decisions D6 to D9). They
are the starting point for the game's 3D models; they do not export models yet.

Run a script with Blender 5.3 from the repository root. The arguments after `--` are the
output image, `lying`, the script's own path, `all` and `full`:

```bash
B="C:/Program Files/Blender Foundation/Blender 5.3/blender.exe"
"$B" -b --python-exit-code 1 -P art/blender/island.py -- out.png lying "$(pwd)/art/blender/island.py" all full
```

| Script | Draws |
|---|---|
| `island.py` | A generated island of 60 hexes with three tribes (`docs/design/map/island.jpg`). `ISLAND_SEED=14` draws the approved one. `LAYOUT_ONLY=1` prints the layout as text instead of rendering. |
| `terrains.py` | One tile of each land type (`terrains.jpg`). |
| `units.py` | The units in every tribe colour, standing and tapped (`units.jpg`). |
| `settlements.py` | Settlement, village, city and the two domestications (`settlements.jpg`). |
| `shrink.py` | Crops and shrinks renders to the 1920 px reference images. Each argument is `source|target|x0,y0,x1,y1`, or `-` for no crop. |

The other files are shared parts the scripts load: `base.py` (tiles, icons, props),
`island_base.py` (large tiles and the tilted board), `units_lib.py` (figures and unit groups),
`terrain_lib.py` and `terrain_new.py` (water, Mountain Belt and the newer land types).

`island.py` reads the hexes from `harness/spec/data/hexes.yaml`. A 60-hex island at 3840 × 2160
takes about 40 minutes to render. The text uses the Windows font Bahnschrift as a stand-in
(decision D4).

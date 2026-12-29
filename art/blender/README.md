# Blender scripts

The scripts that drew the first approved map design (`docs/design/map/`, decisions D6 to D9).

## The design scripts

Run a script with Blender 5.3 from the repository root. The arguments after `--` are the
output image, `lying`, the script's own path, `all` and `full`:

```bash
B="C:/Program Files/Blender Foundation/Blender 5.3/blender.exe"
"$B" -b --python-exit-code 1 -P art/blender/island.py -- out.png lying "$(pwd)/art/blender/island.py" all full
```

| Script | Draws |
|---|---|
| `island.py` | A generated island of all 84 hexes with three tribes (`docs/design/map/island.jpg`), built by the map rules S2.1 to S2.4. `ISLAND_SEED=4` draws the approved one. `LAYOUT_ONLY=1` prints the layout as text instead of rendering. |
| `terrains.py` | One tile of each land type (`terrains.jpg`). |
| `units.py` | The units in every tribe colour, standing and tapped (`units.jpg`). |
| `settlements.py` | Settlement, village, city and the two domestications (`settlements.jpg`). |
| `tent_icon.py` | The site's tab icon (UI3.2): the settlement tent of `settlements.py`, projected from the model's faces into `tent.svg` (served unchanged as `public/favicon.svg`), with `tent_badge.svg` (a dark-badge version, not chosen) and `tent_render.png`. Its arguments after `--` are the output folder and the render size in pixels (512 when left out). `public/favicon.png` is `tent.svg` rasterised at 32 × 32 px. |
| `shrink.py` | Crops and shrinks renders to the 1920 px reference images. Each argument is `source|target|x0,y0,x1,y1`, or `-` for no crop. |

The other files are shared parts the scripts load: `base.py` (tiles, icons, props),
`island_layout.py` (builds an island by the map rules and checks it against them),
`island_base.py` (large tiles and the tilted board), `units_lib.py` (figures and unit groups),
`settlements_lib.py` (tents, huts, longhouse, fire, drying rack, palisade, stone wall, standing stones,
totem, pennant, animals, fence and rows of grain),
`terrain_lib.py` and `terrain_new.py` (water, Mountain Belt and the newer land types).

`island.py` reads the hexes from `harness/spec/data/hexes.yaml`. An 84-hex island at 3840 × 2160
takes about 2 hours to render. `shrink.py` makes the reference image from it with the crop
`440,260,3480,2120`. The text uses the Windows font Bahnschrift as a stand-in
(decision D4).

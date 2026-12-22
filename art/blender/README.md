# Blender scripts

The scripts that drew the approved map design (`docs/design/map/`, decisions D6 to D9), and the
pipeline that builds the game's 3D models from them.

## The game's models

`build.py` builds a group of models, or all of them, renders each model's preview to
`harness/screens/models/<model>.png` and exports the group to `public/models/<group>.glb`, one
node per model, named after it. Run it from anywhere:

```bash
B="C:/Program Files/Blender Foundation/Blender 5.3/blender.exe"
"$B" -b --python-exit-code 1 -P art/blender/build.py -- tiles
"$B" -b --python-exit-code 1 -P art/blender/build.py -- all
```

| Group | Script | Models |
|---|---|---|
| `tiles` | `tile_models.py` | Three variants of each land type (`forest-1` to `forest-3`, `jungle-`, `meadows-`, `shrublands-`, `wetlands-`, `highlands-`, `taiga-`, `tundra-`, `mountain-belt-`) and two of the Sea (`sea-1`, `sea-2`); the coast piece in three variants (`coast-1` to `coast-3`: sandy shore, beach and shallow water along the edge facing +x, which the client turns to each coastal edge); the face-down tile (`face-down`) |
| `units` | `unit_models.py` | The Human, the Warrior and the Leader standing (`human`, `warrior`, `leader`) and seated on stones when tapped (`human-tapped`, `warrior-tapped`, `leader-tapped`), built by the design's `piece` at 1.6 times the design's size beside the tile; the tunics, the Leader's feathers, ties and cape on the `tribe` material |
| `settlements` | `settlement_models.py` | The camp (`settlement`: two tents, a fire, a drying rack and a pennant), the `village` (five huts, a totem, a palisade and a pennant), the `city` (a longhouse, four huts, two standing stones, a stone wall and two pennants), the `pen` (a fence with three animals and a pennant) and the `field` of grain with a pennant, built from the design's parts (`settlements_lib.py`) on flat ground, laid out to fit half a hex, at 1.7 times the design's size; the pennants, the tents' bands, the totem's bands and the longhouse's ridge on the `tribe` material |

`pipeline.py` does the rest for every group: it seeds each model's random numbers with its name
(a rebuild gives the same file), joins the model's parts into one mesh, turns every colour into a
vertex colour on one `palette` material and keeps the tribe-coloured parts on the `tribe`
material (`tribe_material()`; the client gives it the tribe's colour), and exports without normals
(the models are flat-shaded). The tiles are built by the design's own land functions at the
design's size (`island_base.py`, `terrain_new.py`, `terrain_lib.py`) and scaled by 1/1.9 to the
client's hexes, with the ground at the client's tile top (0.1); the board's place at the front
is kept clear of props. A variant is the same land drawn from other random numbers, mirrored
(the second variant) or turned (Mountain Belt, the second Sea).
The `.glb` files are committed; `npm run models` checks them with the glTF Validator.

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

# Phase 09: 3D art

Status: done

## Goal

The island looks as the owner chose: low-poly tiles for every land type, units as groups of
figures, settlements and domestications, all made in Blender by scripts and loaded as glTF.

## Covers

No new rule. It gives UI2.1 and UI2.2 their final look, as decisions D3 and D6 to D9 describe.

## Builds

1. The Blender pipeline: Python scripts that build each model, render a preview and export a
   `.glb`, run from the command line (`docs/stack.md`).
2. Hex tiles (D3, D7), in the "earthy, warm" style: Forest, Jungle, Meadows, Shrublands,
   Wetlands, Highlands, Taiga, Tundra, Mountain Belt and Sea, a few variants of each, the sandy
   shore and shallow water of coast hexes, and the ring of sea as scenery; face-down hexes as the
   island's outline.
3. Units (D8): the [Human], [Warrior] and [Leader] figures in the tribe colours, seated on stones
   when tapped.
4. Settlements and domestication (D9): the camp, the village, the city, the pen and the field,
   with pennants in the tribe colour.
5. The client lays the models out with the hex boards of 08 kept readable over them, adds the
   water animation, and respects `prefers-reduced-motion`.
6. Previews of every model, and screenshots of the island at whole-map and close zoom, in the
   harness report.

## Required scenarios

None new: the screens scenarios of 08 and the browser tests must still pass with the models.

**Measured from this phase:** budget `game-assets`.

## What the owner can try

Play a match on the live site on the finished island: every land type, unit, settlement, village,
city and domestication as designed, at every zoom.

## Known gaps

- The discovery cards still show the placeholder pictures (D2), until 15.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- At whole-map zoom every land type can be told from the others, and every hex board stays
  readable, in the screenshots at all three sizes.
- A match opens on an ordinary connection within the `game-assets` budget.

## For the owner's approval

Written by the helpers.

- approved (2026-12-22). Q112.1 (**hard to undo**): the engine records the hex a domestication is made on, the tribe view
  carries it, and the map shows the tribe's pen or field there (D9); ST6.1 and UI2.2 say so.
  Options: the pen and field only in the panels; beside the tribe's first settlement. Unfinished
  matches saved before the deploy close on load (save version 6 to 7) and the protocol goes from
  8 to 9. Shows up on the map after a domestication.
- approved (2026-12-22). Q112.2: the `.glb` models are built by the Blender scripts and committed in `public/models/`;
  GitHub and the deploy do not run Blender. Option: build them in CI. Shows up in the repository.
- approved (2026-12-22). Q112.3: each piece is modelled once and its `tribe` material takes the tribe's colour from the
  design tokens. Option: one model per colour. Shows up on every unit, settlement and pennant.
- approved (2026-12-22). Q112.4: the glTF Validator (`gltf-validator`, dev dependency) checks every model in a new step
  of `npm run check` (protected change to the `check` script). Option: check only in the Blender
  scripts. Shows up in the check.
- approved (2026-12-22). Q112.5: the models load with Three.js's own `GLTFLoader`, no new library, no compression unless
  the `game-assets` budget needs it. Option: drei; Draco. Shows up in the download.
- approved (2026-12-22). Q112.6: a project check in `tools/harness/` (protected) measures `game-assets`. Shows up in the
  harness report's budgets.
- approved (2026-12-22). Q112.7: three variants per land type, two for the Sea, picked by a stable hash of the hex, so
  every player sees the same island. Shows up on the map.
- approved (2026-12-22). Q112.8: the sandy shore is drawn only along edges facing a face-up Sea hex or the outside of
  the island, not face-down hexes. Shows up on the coast.
- approved (2026-12-22). Q112.9: two rings of Sea tiles around the island are scenery, not clickable. Shows up around
  the island.
- approved (2026-12-22). Q112.10: the water moves at most 30 frames a second, not at all under reduced motion or in a
  hidden page; browser screenshots use reduced motion. Shows up on the Sea.
- approved (2026-12-22). Q112.11: the hex boards and badges are drawn over the models. Shows up on every board.
- approved (2026-12-22). Q112.12: model previews go to `harness/screens/models/` beside the island screenshots. Shows
  up in the harness report.

- approved (2026-12-22). Q113.1: dev dependency `gltf-validator` 2.0.0-dev.3.10 (2024-10-22, pinned, 0 KB in the client),
  run by `npm run models`. Option: no validator. Shows up in `package.json`.
- approved (2026-12-22). Q113.3: `game-assets` sums the files in `public/models/` (copied unchanged into the build);
  the icons are in the code budget and the placeholder card pictures are not counted. Options:
  measure the built folder; count the card pictures. Shows up in the harness report's budgets.
- approved (2026-12-22). Q113.4 to Q113.6: each model is one mesh with its colours as vertex colours on one `palette`
  material (plus `tribe`), exported without normals (flat-shaded), tiles with the ground at the
  client's tile top. Options: one material per colour; normals in the files. Shows up in the
  model files' size and the map's draw calls.
- approved (2026-12-22). Protected change (WF-04, WF-20): the `check` script in `package.json` runs the new step
  `npm run models` after `secrets`, to check every model (Q112.4, Q113.2).
- approved (2026-12-22). Protected change (WF-04): new files in `tools/check/` (`validateModelsTool.ts`,
  `modelProblems.ts` with its test, `MODELS_FOLDER.ts`, `gltf-validator.d.ts`), the model check.
- approved (2026-12-22). Protected change (WF-04): `tools/harness/measureGameAssets.ts` (with its test) and
  `tools/harness/runProjectChecks.ts` reporting it, the `game-assets` measure (Q112.6, Q113.3).
- approved (2026-12-22). Q114.1: the map is lit and coloured as the previews are: no tone mapping, an ambient light in
  the previews' world colour and a sun as theirs, two new design tokens; no shadows yet. Option:
  keep the old light. Shows up on every tile.
- approved (2026-12-22). Q114.2: boards and badges are drawn without depth test, after the models (Q112.11). Shows up on
  every board.
- approved (2026-12-22). Q114.3: the models load once when the map opens and every hex draws the same geometry and
  material; a hex keeps its cylinder until its model is there. Option: wait for the models
  before showing the map. Shows up while the map opens.
- approved (2026-12-22). Protected change (WF-04): `eslint.config.js` lets the map set the Three.js properties
  `depthTest`, `dispose`, `geometry`, `material` and `renderOrder` in JSX (Q114.6).

- approved (2026-12-22). Q115.1: the tiles are built by the design's own land functions at the design's size and scaled
  by 1/1.9 to the client's hexes, so their sides are thinner (down to y = -0.016). Option: draw
  the props anew at the client's size. Shows up on every tile.
- approved (2026-12-22). Q115.2: props stay out of the large board's place on lands with a board. Shows up around the
  boards.
- approved (2026-12-22). Q115.3: variants differ by their random numbers, the second is mirrored, Mountain Belt's are
  turned by 120 degrees, the second Sea by 180; the client's hash of `q,r` picks one. Shows up on
  the map.
- approved (2026-12-22). Q115.4: the 29 tile models are 2.3 MB of the 8 MB `game-assets`, uncompressed. Option: fewer
  props. Shows up in the download.
- approved (2026-12-22). Q116.1: the coast is one edge piece in three variants (sand, beach and shallow water), turned by
  the client to every land edge facing a face-up Sea hex or the outside; shallow water of two
  land hexes overlaps in a sea hex's corner. Options: the shore baked into the land tiles; shallow
  water on the Sea tiles. Shows up on the coast.
- approved (2026-12-22). Q116.2: the ring of sea is the hexes one and two steps outside the island, `sea-1`/`sea-2` by
  the hex hash, not clickable, drawn once the models load; the whole-island view still frames
  only the island. Shows up around the island.
- approved (2026-12-22). Q116.3: the face-down tile is a plain tile back in the face-down colour with a raised inset.
  Shows up on every face-down hex.
- approved (2026-12-22). Q116.4: about 200 meshes on the map, no instancing yet. Option: instancing in item 5. Shows up
  in the frame time.
- approved (2026-12-22). Q117.1: the units are drawn 1.6 times the design's size beside the tile, so a Human reads at
  whole-map zoom among the props. Options: the design's size; a clearing in every tile. Shows up
  on every unit.
- approved (2026-12-22). Q117.2: the Leader's cape is in the tribe colour, not the design's darker shade, on the one
  `tribe` material. Option: a second, darker tribe material. Shows up on every Leader.
- approved (2026-12-22). Q117.3: a unit stands just behind its hex's centre, or at the back left beside a settlement;
  a small cone stands in until the models load. Shows up on every unit.
- approved (2026-12-22). Q118.1: ST6.1 says a domestication stays on its hex as the tribe's pen or field, UI2.2 that the
  map shows it there and its board counts as holding the tribe's piece, V1.2 that every player
  sees it. Shows up in the rulebook.
- approved (2026-12-22). Q118.2 (harness, WF-05): a tribe's `domesticated` in scenarios is a list of `{ kind, at }`; the
  eight scenarios naming it give the hex; new scenario "Every player sees the hex a domestication
  was made on". Option: a separate `domesticated_at` field. Shows up in the harness report.
- approved (2026-12-22). Protected change (WF-04, TE-04): `harness/required.yaml` requires the new scenario from 09.
- approved (2026-12-22). Protected change (WF-04): `tools/harness/GIVEN_MATCH_SCHEMA.ts` reads a given tribe's
  `domesticated` as a list of `{ kind, at }` (Q118.3).
- approved (2026-12-22). Q118.4: a hex board with only a domestication is coloured and small as for the tribe's piece,
  with no badge, and "Boards on the map" names it ("red pen of animals", "field of grain");
  the stats panel's Domesticated list still names the kinds. Shows up on the map's boards.
- approved (2026-12-22). Q119.1: the camp, village, city, pen and field are laid out anew from the design's own parts to
  fit half a hex, at 1.7 times the design's size; the design's layouts span the whole back of the
  hex. Options: the design's layouts at the design's size, with the unit in front of them. Shows
  up on every settlement and domestication.
- approved (2026-12-22). Q119.2: a settlement or domestication stands in the middle of its hex when alone and on the
  right half beside a unit (the unit on the left); a settlement and a domestication on one hex
  take the right and left halves, and a unit there stands in front of them. Option: one fixed
  place for each piece. Shows up on every hex with a piece.
- approved (2026-12-22). Q120.1: the Sea and the shallow water rise and fall in slow waves of the map position (the
  Sea only down, the shallow water only up, at most 0.004), moved in the shader. Options: a
  colour shimmer; whole tiles bobbing. Shows up on the Sea and the coast.
- approved (2026-12-22). Q120.2: water frames are asked for at most 30 times a second whenever the map shows, none in a
  hidden page or under reduced motion. Option: only while a Sea hex is in view. Shows up in the
  frame rate.
- approved (2026-12-22). Protected change (WF-04): `playwright.config.ts` runs every browser test with
  `reducedMotion: "reduce"`, so screenshots and the map view test see still water (Q120.3).
- approved (2026-12-22). Q120.4: units, settlements and domestications draw over the tiles' trees and peaks (depth
  cleared before them); the event-spot outlines now show over the trees too. Option: smaller
  trees. Shows up on every piece in Forest, Jungle and Taiga.
- approved (2026-12-22). Q120.5: two tribes' domestications on one hex (the rules allow it) stand on the right and left
  halves, a third holding at the back, a unit in front; "Boards on the map" names each. Option: a
  rule forbidding it. Shows up on such a hex.
- approved (2026-12-22). Q121.1: the island screenshots show settlements, domestications and units from a made-up view
  (every hex face up) that the browser test's window puts in place of the room's views, built by
  the engine's `viewFor` from the real match. Options: a test-only page in the client; playing to
  a settlement; units only. Shows up in the island screenshots.
- approved (2026-12-22). Protected change (WF-04): `tools/harness/runProjectChecks.ts` adds the report section "Models
  and the island" from the new `tools/harness/picturesSection.ts` and `SCREENS_FOLDER.ts`
  (Q121.3), so the previews and island screenshots show in the harness report.
- approved (2026-12-22). Q122.2: below 1920 pixels the stats panel puts fewer tiles in a row (2 at 1280x720) and the
  upkeep cost takes two tiles' room, so no label or value is cut (UI2.1 changed first). Options:
  smaller labels; a known gap. Shows up in the stats panel on smaller screens; the upkeep cost
  tile is wider at every size. (Q122.1, the bottom bar's lists scrolling inside the bar, carries
  out UI1.3 as written.)
- approved (2026-12-22). Q123.1 (harness, WF-05): the `game-assets` budget's name and `measured` text say what Q113.3
  settled (every file under `public/models/`, summed by the harness); the limit is unchanged.
  Shows up in the harness report's budgets.
- approved (2026-12-22). Q123.3 (harness, WF-05): UI2.2 says a domestication's board has no badge, as Q118.4 built it.
  Option: a pen or field badge. Shows up in the rulebook's screens part.
- approved (2026-12-22). Protected change (WF-04): `tools/harness/picturesSection.ts` says the model previews are
  rendered by the Blender scripts, not `npm run models` (Q123.2, review finding R3).
- approved (2026-12-22). Protected change (WF-04): `tools/check/modelProblems.test.ts` asserts the validator's exact
  message for a dangling scene reference instead of any error (review finding R6).

## Waiting for the owner

Nothing: the phase needs no secret, account or setting from the owner. Blender 5.3 is installed
on this machine (checked 2026-12-22: `"C:/Program Files/Blender Foundation/Blender 5.3/blender.exe"
--version` prints `Blender 5.3.0`); GitHub's check and the deploy do not need it (Q112.2).

## Progress

Written by the starter (2026-12-22). Weekly usage at start: 22% (2x usage promotion active during
this phase; the end figure's change is doubled for the statistics). At the end: 29% shown, so
7 points used, recorded as 14 % (22 → 36) in `phase-statistics.md`.

For every builder: read Q112 (`open-questions.md`) first; it settles the domestication's hex, the
model files, the tribe colours, the validator, the loader, the `game-assets` measure, the
variants, the coast, the sea ring, the water animation, the boards over the models and the
previews. The look is decided by D3 and D6 to D9 (`decisions.md`) and drawn in
`docs/design/map/` (`island.jpg`, `terrains.jpg`, `units.jpg`, `settlements.jpg`); look at only
the picture your item needs. The approved design was drawn by the scripts in `art/blender/`
(`README.md` there): reuse their shapes and colours (`base.py`: tiles, props, `mat`, `link`,
`prism`, `blob`, `tree`, `rock`, `bush`; `terrain_lib.py`: water, Mountain Belt; `terrain_new.py`:
Jungle, Wetlands, Shrublands, Tundra; `island_base.py`: large tiles, `scatter`, `clear_front`;
`units_lib.py`: `figure`, `piece`; `settlements.py`: tents, huts, longhouse, fire, palisade,
stone wall, menhir, totem, pennant) rather than drawing anew. Run Blender as
`"C:/Program Files/Blender Foundation/Blender 5.3/blender.exe" -b --python-exit-code 1 -P <script>
-- <args>` from the repository root, output to the scratchpad unless it is a committed file, and
look at a preview only for the model you are working on. Blender's Z-up becomes glTF's Y-up on
export. The client's hexes are pointy-topped with circumradius 1 (`src/client/hexCentre.ts`:
width sqrt(3), row height 1.5), the same as `R = 1.0` with corners at 30 + 60·i degrees in
`base.py`; model every tile at that size, centred on the origin, its top at the height the
client's boards expect (`HexTile.tsx` `TILE_TOP`, `HexBoardWithBadges.tsx`). Existing client code
to extend, not duplicate: `map/GameMap.tsx` (an orthographic R3F `Canvas`, `frameloop="demand"`,
lazy-loaded), `map/HexTile.tsx`, `map/UnitMarker.tsx`, `map/SettlementMarker.tsx`,
`map/HexBoardWithBadges.tsx` (large and small boards, D6), `map/FitScene.tsx`, `map/HexRing.tsx`,
`map/EventSpotOutline.tsx`, `map/ExhaustionCounterMarker.tsx`, `hexColourToken`, `landColourToken`,
`playerColourToken`, `readDesignToken`, `hexNeighbours`, `faceUpNeighbours`,
`faceDownNeighbours`. The map is a canvas (`role="img"`): tests read it through the panels and
"Boards on the map", never pixels; the jsdom tests use `StubGameMap` (`src/client/testing/`), so
the models load only in the browser tests. No rule is new; the screens scenarios of 08 and every
browser test must keep passing: each builder runs the spec files of the screens it changes
locally (`npx playwright test e2e/<file> --workers=2`, after CF-06's check of port 8787), and item
6 retakes the screenshots. Python scripts follow the project's rules where they apply: no
comments, descriptive names, small functions. Budgets: `game-assets` (8 MB, measured from this
phase) and the client code budgets in `.size-limit.js` (the loader is code; the models are not).
Order: 1.1, 1.2, 2.1, 2.2, 3, 4.1, 4.2, 5, 6 (4.1 touches only the engine, the view and the
harness, and can go at any point before 4.2).

- [x] **1.1 The Blender pipeline** (large). One command-line entry, `art/blender/build.py`, that
  builds a named group of models (or all), renders each model's preview PNG to
  `harness/screens/models/` (Q112.12) and exports `.glb` files to `public/models/` (Q112.2),
  grouped by kind (`tiles.glb`, `units.glb`, `settlements.glb`, each model a named node), with
  the tribe-coloured parts on one material named `tribe` (Q112.3). Prove it end to end with one
  tile (Meadows, first variant). Add the glTF Validator step to `npm run check` (Q112.4: a pinned
  `gltf-validator` dev dependency, recorded in `open-questions.md` as WF-09 asks; the `check`
  script names the new step as `npm run <step>`, WF-20; its script under `tools/check/` or
  similar is protected, `kit.json` `protectedPaths`), and the `game-assets` measurement
  (Q112.6: `tools/harness/runProjectChecks.ts` and `readCheckMeasurements.ts` show how a project
  check reports a measurement; `createHarnessSetup.ts` lists budgets checked elsewhere). Each
  protected change gets its line under **For the owner's approval**. Update `art/blender/README.md`
  (the scripts now export) and `docs/stack.md` only if a fact there changes.
  Done (2026-12-22): `art/blender/build.py -- <group|all>` with `pipeline.py` and
  `tile_models.py` (only `meadows-1` so far), `public/models/tiles.glb` (50 KB),
  `harness/screens/models/meadows-1.png`, `npm run models`, `game-assets` measured (0.05 MB).
  Differs from the phase file: `game-assets` is measured from `public/models/`, not the built
  client (Q113.3); `base.py` now accepts fewer arguments after `--`. For later items: Q113.4
  to Q113.7. Each model is one node named after it (`meadows-1`), one mesh with a `palette`
  material carrying vertex colours (`COLOR_0`, linear) and, for pieces, a `tribe` material
  (`tribe_material()` in `pipeline.py`); no normals, so `GLTFLoader` sets `flatShading`
  and the client must keep that on any material it swaps in. glTF Y-up: Blender's +Y (the back
  of the tile) is the client's -Z, the board's place (`FRONT`, Blender y = -0.55) is +Z. Tile
  ground at y = 0.1 (`TILE_TOP`), sides down to y = -0.12, radius 0.985. The previews use
  Eevee, the "Standard" view transform, the warm sun of `base.py` (`P["sun"]`, `sun_color`,
  `sun_rot`) and world colour `P["world"]` at strength 0.85: match those in 1.2. A new model
  is a function in a group's script, listed in its dict (`TILE_MODELS`); a new group is one
  line in `GROUPS` in `build.py` (its `drop` is how far its Blender origin is lowered;
  pieces standing on a tile likely want `TOP - CLIENT_TILE_TOP` too, or 0 if built at z = 0).
  Size: the Meadows tile is about 2,000 triangles, 50 KB; 32 tile models at that size are about
  1.6 MB, well inside 8 MB, so no compression is needed yet.
- [x] **1.2 The client loads the models** (large). A loader for `public/models/*.glb` with
  Three.js's `GLTFLoader` (Q112.5), loaded once and shared by every hex (clone or instance; keep
  draw calls low for 84 tiles), with the cylinder of `HexTile.tsx` kept for any land type whose
  model does not exist yet, so the map works between items. Match the previews' colours (check
  the renderer's colour space and tone mapping against the Blender preview). Recolour the
  `tribe` material from `playerColourToken` (Q112.3). The boards and badges draw over the models
  (Q112.11: draw them after the models without depth test, or by render order). Clicks on a model
  still choose its hex. Show the Meadows tile from 1.1 on the map.
  Done (2026-12-22): `useMapModels` loads `MODEL_FILES` once with `GLTFLoader`; `mapModelsOf`
  turns each named node into a `MapModel` (its meshes' geometry and material); `TileShape` draws
  the model, or the cylinder while there is none; `ModelMeshes` draws shared geometry and
  material with `dispose={null}` and swaps the `tribe` material for a coloured copy
  (`tribeColouredModel`); `MapLights` and the Canvas's `flat` match the previews (Q114.1, the
  Meadows ground measures about the same as its preview); boards and badges draw without depth
  test after the models (Q114.2). Differs from the phase file: nothing. For later items: a new
  model file goes into `MODEL_FILES`; a hex's model name comes from `tileModelNameOf` (2.1
  replaces its `-1` with the hashed variant, 2.2 adds the face-down tile, which keeps the
  cylinder until then); units and settlements draw with `<ModelMeshes model tribeColour>`
  inside a clickable group, and take `models` from `GameMap` (loaded once there). The
  sun-and-sky light changes the placeholders' look too (darker cylinders and cones). Browser
  screenshots were not retaken (item 6).
- [x] **2.1 The land tiles** (large; split into 2.1a and 2.1b if it passes three commits). D3,
  D7: Forest, Jungle, Meadows, Shrublands, Wetlands, Highlands, Taiga, Tundra, Mountain Belt and
  Sea, three variants per land type and two for the Sea (Q112.7: the client picks a variant by a
  stable hash of the hex key), in the "earthy, warm" style of `terrains.jpg`; props keep the
  board's place at the front of the tile low (D6, Q112.11), and Mountain Belt and Sea carry no
  board. Exit criterion: at whole-map zoom every land type can be told from the others.
  Done (2026-12-22): `tile_models.py` builds 29 tiles (`<land>-1` to `-3`, `sea-1`, `sea-2`) with
  the design's own land functions at the design's size, scaled by 1/1.9 (Q115); `tiles.glb` is
  2.3 MB; previews in `harness/screens/models/`; `tileModelNameOf` picks the variant by a hash of
  the hex key, with a test that every land type's variants are in `tiles.glb`. On the map (first
  path, 1920x1080) the land types read apart at whole-map zoom. Differs from the phase file: the
  tile sides are thinner (down to y = -0.016, Q115.1); `meadows-1` was rebuilt. For later items:
  `build.py` now loads `island_base.py` (K = 1.9, `R = K`, its `scatter` with `KEEP_OUT`,
  `PLAQUE_Y`, `CLEARING`), `units_lib.py`, `terrain_lib.py` and `terrain_new.py` before
  `pipeline.py`, so every design function is at hand; a group's entry in `GROUPS` is now a
  placement matrix (`TILE_PLACEMENT`: scale 1/K, ground to 0.1), not a drop, and a mirrored part
  gets its normals flipped. Units and settlements drawn with the design's functions want the
  same 1/K scale. `turned(build, degrees, mirrored)` in `tile_models.py` turns a model. Sea
  shore and shallow water (2.2) can use `P["sand"]`, `P["shallow"]` from `island.py`. Browser
  screenshots were not retaken (item 6).
- [x] **2.2 The coast, the ring of sea and the face-down hexes** (large). The sandy shore and
  shallow water as edge pieces the client lays on each land tile's edges facing a face-up Sea hex
  or the outside of the island, never a face-down hex (Q112.8); two rings of Sea tiles around the
  island as scenery, not clickable, not in "Boards on the map", with "Show the whole island"
  still framing the island (Q112.9, `FitScene.tsx`, `WHOLE_ISLAND_CAMERA.ts`); a face-down tile
  model (the back of a tile) that draws the island's outline.
  Done (2026-12-22): `tile_models.py` builds `coast-1` to `coast-3` and `face-down` (Q116);
  `tiles.glb` is 2.40 MB. `coastPiecesOf` lists the coastal edges, `scenerySeaOf` the two rings,
  `MapScenery` draws both without click handlers; `tileModelNameOf` gives face-down hexes
  `face-down`. Seen on the map (first path, 1920x1080 and 2560x1440): the shore, the beach over
  the gap and the shallow water join at corners; face-down hexes read as the island's outline.
  Differs from the phase file: nothing; `GameMap`'s markers moved to `MapPieces` (size limit).
  For later items: units and settlements (3, 4.2) are drawn in `MapPieces.tsx`. The coast's
  sand sits 0.004 to 0.007 above the tile top (client units) and the shallow water at y = 0.058,
  above the sea's ripples; item 5's water animation must keep the sea surface below that. The
  ring of sea is drawn as Sea tiles, so animating `sea-1`/`sea-2` animates it too. Browser
  screenshots were not retaken (item 6).
- [x] **3 Units** (large). D8: [Human] (one figure with a basket of food), [Warrior] (two men,
  stone club and stone axe), [Leader] (three figures: the Leader with a feather headdress and a
  flint-tipped spear with ties in the tribe's colour, a man with a club, an unarmed man), no
  bases, tribe-coloured parts on the `tribe` material; each also seated on stones for a tapped
  unit. The view already has what the client needs (`UnitView.kind`, `isTapped`). Replace
  `UnitMarker.tsx`'s cone with the models; a unit and a settlement or domestication on the same
  hex stand apart, behind the small board.
  Done (2026-12-22): `unit_models.py` builds `human`, `warrior`, `leader` and their `-tapped`
  with the design's `piece` (Q117); `units.glb` is 0.18 MB (`game-assets` 2.58 MB); previews in
  `harness/screens/models/`. `UnitMarker` draws `unitModelNameOf(unit)` in the tribe colour at
  `unitStandingPlaceOf`, a small cone until the models load. Seen on the map (first path,
  2560x1440): the Humans stand above their small boards in the tribe colour. Differs from the
  phase file: the units are 1.6 times the design's size (Q117.1); `pipeline.py` now keeps the
  `tribe` faces (Q117.4); `build.py`'s `GROUPS` is now `MODEL_GROUPS` (the design's
  `units_lib.py` has its own `GROUPS`), each entry with its preview's frame and aim height. For
  later items: 4.2 passes `isBesideASettlement` (`unitStandingPlaceOf`) also for a pen or field
  on the unit's hex, and puts the settlement's models on the right half of the hex; the shared
  `TILE_TOP` (0.1) is in `map/TILE_TOP.ts`. Browser screenshots were not retaken (item 6).
- [x] **4.1 The domestication's hex** (large; **hard to undo**, Q112.1). First a `HARNESS:`
  commit: ST6.1 (`harness/spec/settlements.md`) says the domestication stays on the hex it was
  made on, UI2.2 (`harness/spec/screens.md`) says the map shows the tribe's pen or field there,
  with a scenario that a domestication's hex is in every player's view (extend the domestication
  scenarios in `harness/scenarios/settlements.yaml`; mind RB-01). Then the engine:
  `Tribe.domesticated` records kind and hex (`src/rules/domesticate.ts` stores the intent's `at`;
  its users: `changeLearningsOf`, `endPointsOf`, `hasBothDomestications`, `influenceCountOf`,
  `lastingLearningsOf`, `tribeViewOf`), `TribeView.domesticated` carries it, `PROTOCOL_VERSION`
  8 to 9 (AR-10), `SAVE_SCHEMA_VERSION` 6 to 7 (AR-09, `src/server/`; old rooms close on load),
  and the client's panels that list domestications keep working. The hex's board counts as
  occupied (small, D6) in `hexBoardsOf`.
  Done (2026-12-22): spec first (`fefe998`: ST6.1, UI2.2, V1.2, the scenario format's
  `domesticated` as `{ kind, at }`, new scenario "Every player sees the hex a domestication was
  made on", Q118); `Tribe`/`TribeView.domesticated` is a list of `DomesticatedHex` (`kind`,
  `at`, `src/shared/DomesticatedHex.ts`), `domesticate` stores the intent's `at`;
  `PROTOCOL_VERSION` 9, `SAVE_SCHEMA_VERSION` 7. `hexBoardsOf` counts a domestication's tribe as
  the occupant (coloured, small board, no badge, not highlighted), `hexBoardText` adds "<colour>
  pen of animals" / "field of grain". Rulebook updated (version 1797956529-2941). Differs from
  the phase file: V1.2 also names domestications (Q118.1). For later items: 4.2 finds a hex's
  domestication with `domesticationOnHex(view, at)` (`src/client/`, returns `seat` and
  `domesticated.kind`) and passes `isBesideASettlement` for it too.
- [x] **4.2 Settlements and domestication models** (large). D9: the camp (two tents, a fire, a
  drying rack, a pennant), the village (five huts, a totem, a palisade), the city (a longhouse,
  huts, standing stones, a stone wall, two pennants), the pen (a fence with animals) and the field
  of grain, pennants and decorations on the `tribe` material. Replace `SettlementMarker.tsx`'s
  cones; add the pen and field on the hexes from 4.1. Keep the settlement outline (`HexRing`).
  Done (2026-12-22): `settlement_models.py` builds `settlement` (the camp), `village`, `city`,
  `pen` and `field` from the design's parts, now in `settlements_lib.py` (the design's
  `settlements.py` loads them from there), on flat ground at 1.7 times the design's size (Q119.1);
  `settlements.glb` is 0.24 MB (`game-assets` about 2.82 MB); previews in
  `harness/screens/models/`. `PieceMarker` draws every unit, settlement and domestication (it
  replaces `UnitMarker` and `SettlementMarker`) at `piecePlaceOf(piece, piecesOnHex)` (it replaces
  `unitStandingPlaceOf`, Q119.2); `DOMESTICATION_MODEL_NAMES` names the pen and field; a test
  finds every level and domestication in `settlements.glb` with a tribe part. The settlement
  outline (`HexRing`) is unchanged. Seen in a Blender composition of the exported models at the
  client's places (scratch only): the pieces fit their halves and leave the board's place clear;
  the first path's browser test passes at 2560x1440 (no e2e test builds a settlement, so none is
  seen in the browser yet). Differs from the phase file: nothing. For later items: Forest,
  Jungle and Taiga trees hide part of a settlement or field at whole-map zoom, as they do units
  (item 5 may want to check it); two tribes' domestications on one hex would share a place.
  Browser screenshots were not retaken (item 6).
- [x] **5 Water animation, reduced motion and readable boards** (large). The Sea tiles and the
  shallow water move gently (Q112.10): `frameloop="demand"` with frames asked at most 30 times a
  second while water is on screen, none under `prefers-reduced-motion: reduce` or while the page
  is hidden; browser screenshots with reduced motion (set per test or in `playwright.config.ts`,
  protected). Check every hex board stays readable over the models at whole-map zoom and close
  zoom at 1280×720, 1920×1080 and 2560×1440 (exit criterion); fix any board a model hides.
  Done (2026-12-22): `WaterClock` (`startWaterClock`, tested) invalidates at most 30 times a
  second, not in a hidden page, not under reduced motion (`usePrefersReducedMotion`);
  `withMovingWater` gives `sea-*` and `coast-*` a `MovingWaterMaterial` that moves their blue
  vertices in the shader (Q120.1). `playwright.config.ts` sets `reducedMotion: "reduce"`
  (protected). From the 4.2 report: pieces now draw over the tiles' trees (`PiecesOverTiles`
  clears depth before `PIECE_RENDER_ORDER`, Q120.4); two tribes' domestications on one hex get a
  place each and both names on the board (`piecePlaceOf(index, pieces)`, Q120.5); settlements,
  villages, a city, pens and fields were looked at in the browser on a scratch page drawing
  `GameMap` with a made-up view, whole-map and close at all three sizes: every board readable
  (Q120.6). `mapView` and `firstPath` browser tests pass locally. Differs from the phase file:
  frames are asked whenever the map shows, not only while water is on screen (Q120.2). For later
  items: item 6's screenshots are taken with reduced motion (still water); still no e2e test
  builds a settlement or domestication, so the island screenshots show only units unless item
  6 sets one up. Browser screenshots were not retaken (item 6).
- [x] **6 Previews and island screenshots in the report** (small). Every model's preview in
  `harness/screens/models/`, and screenshots of the island at whole-map and close zoom at the
  three sizes (`checkScreen` in the browser tests), shown in the harness report; retake the
  screenshots of every browser test the models changed (`npx playwright test --workers=2`
  locally). Check that a match opens within the `game-assets` budget (the measure of 1.1).
  Done (2026-12-22): the new browser test `e2e/island.spec.ts` takes `island-whole` and
  `island-close` (two "Zoom in" steps) at the three sizes with `checkScreen`, on a made-up view
  with every hex face up and the camp, villages, city, pens, fields and units of both tribes,
  put in place of the room's views in the test's window (Q121.1); the harness report's new
  section "Models and the island" shows the 44 model previews and the six island screenshots
  (Q121.3). Retaken locally with `--workers=2`: firstPath, mapView, eventSpots, tribeBoards,
  discoveryCards, traditions, unitActions, clickTargets and island (the lobby, rules page and
  larger-screen tests show no map). `game-assets` is 2.82 MB of 8 MB, no compression needed.
  Differs from the phase file: the island screenshots come from a made-up view, since no
  browser test builds a settlement (Q121.1). For later items: at 1280x720 the bottom bar's
  lists of four units and three settlements grow up over the map and its "Map view" buttons
  (seen in `island-whole-1280x720.png`; phase 08's layout, not changed here).

### Finish

#### Finisher results (2026-12-22)

- Every entry the phase builds carries phase "09" in `harness/required.yaml` (the domestication scenario, budget `game-assets`).
- Local `npm run check`: passed (3.39 minutes). `npm run harness:phase-end`: passed.
- GitHub Check, run 51123308570: success; browser tests at 1280x720, 1920x1080 and 2560x1440 all passed, including discoveryCards at 1280x720 (the earlier local failure on "Harpoon, discovered, mastered" did not recur).
- Screenshots were retaken by item 6; `docs/enforcement.md` gained a row for `npm run models`.
- No findings.

#### Review findings (2026-12-22)

- [x] **R1 (should fix)** FE-05; plan.md known-gap rule. At 1280x720 the bottom bar's lists
  ("Your units", "Your settlements") overflow the fixed-height `.bottomBar`
  (`GameScreen.module.css:541-553`): the "Your units" heading covers "Pan down", and the third
  settlement button falls below the viewport (`island-whole-1280x720.png`,
  `island-close-1280x720.png`). Reachable in play (U2.2 allows 6 units). The stats panel also
  clips "1 Opportu" and "INFLUENCI" there. Fix: let the lists scroll inside the bar or grow the
  bar upward with "Map view" moved clear; assert in `e2e/island.spec.ts` that every "Your units"
  and "Your settlements" button and "Pan down" are in the viewport and clickable; fix the stats
  panel clipping or list it as a known gap with the phase that fixes it; retake the 1280x720
  screenshots.
  fixed: "Your units" and "Your settlements" take exactly the bar's height and scroll inside it
  (UI1.3, Q122.1), so nothing covers "Pan down" and every button can be scrolled to; the stats
  panel puts as many tiles in a row as are 84 pixels wide (2 at 1280x720, 4 at the larger sizes)
  and the upkeep cost takes two tiles' room, so no word is cut (UI2.1 changed first, Q122.2).
  `e2e/island.spec.ts` checks both at all three sizes; it passed locally at all three, and the
  island screenshots, and the 1280x720 discoveryCards and tribeBoards ones, are retaken. Every
  browser screenshot was then retaken in a full local run (2026-12-22, `--workers=2`, 54 passed,
  nothing on 8787 before or after), with the fixes for R2 to R8; it also added
  `unitActions.spec.ts/forage-refused-1280x720.png`, the test's other ending, which that
  random setup reached.
- [x] **R2 (should fix)** WF-03/WF-05. `harness/budgets.yaml` `game-assets` name and `measured`
  text still describe the build and icons, not Q113.3 (`public/models/` only). Fix: a `HARNESS:`
  commit updating the text, referencing Q113.3.
  fixed: the name and `measured` text now say every file under `public/models/`, summed by the
  harness's project checks (Q113.3, Q123.1); the limit is unchanged.
- [x] **R3 (should fix)** WF-02. `tools/harness/picturesSection.ts` says the previews are rendered
  by `npm run models` (they come from `art/blender/build.py`); the `docs/enforcement.md` row says
  `models` measures `game-assets` (the harness does). Fix both texts; WF-04 line for the
  protected file.
  fixed: the report section says the Blender scripts (`art/blender/build.py`) render the
  previews, and the `docs/enforcement.md` row says `npm run models` checks the models while the
  harness measures `game-assets` (Q123.2, WF-04 line written).
- [x] **R4 (suggestion)** WF-03, UI2.2. The spec does not say a domestication's board has no
  badge (Q118.4, `badgesOn`). Fix: add "with no badge" to UI2.2 in a `HARNESS:` commit.
  fixed: UI2.2 says a domestication's board has no badge for it (Q118.4, Q123.3).
- [x] **R5 (suggestion)** Test strength. `piecePlaceOf.test.tsx` crowded-hex tests check only Set
  sizes; assert the exact places (Q119.2, Q120.5). `hexBoardsOf.test.tsx` highlight assertion
  would pass without the change; add an own-domestication highlight case.
  fixed: the crowded-hex tests assert every exact place (halves, the third holding at the back,
  the unit in front); a new case selects the player's own domestication in their own turn and
  asserts it is not highlighted.
- [x] **R6 (suggestion)** Test strength. `modelProblems.test.ts` checks `length > 0`; assert the
  exact validator message for the dangling `"scene":3`.
  fixed: asserts `unlinked.gltf: error UNRESOLVED_REFERENCE at /scene: Unresolved reference: 3.`
  (WF-04 line written).
- [x] **R7 (suggestion, unsure)** TE-07/FE-12. discoveryCards at 1280x720 failed once locally at
  `e2e/takeAMasterCard.ts:53` (unchanged in this phase; passed on GitHub). Fix: run it with
  `--repeat-each=5 --workers=2` against a fresh `wrangler dev` (CF-06); if it fails, read the
  trace (seed, Master button state) before changing anything; a load cause goes to
  `proposed-rules.md`.
  settled: `discoveryCards.spec.ts` (with `tribeBoards.spec.ts`) ran at 1280x720 with
  `--repeat-each=5 --workers=2` against a fresh `wrangler dev` (nothing on 8787 before or after):
  all 15 runs passed, the two discoveryCards tests 5 times each. With no failure there is no
  trace to read and no cause to fix; the earlier failure is taken as a one-off load time-out
  (FE-12 already covers it), so no code, test or rule changed.
- [x] **R8 (suggestion)** Robustness. `useMapModels.ts` drops model load errors silently; log the
  failed file name with `console.error` (AC-03).
  fixed: each model file that fails to load is named in `console.error` ("The map model
  /models/tiles.glb did not load."), and the map keeps its plain cylinders; the new
  `useMapModels.test.tsx` checks it.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 4 | 122,268 | 35 | done |
| Builder 1.1 | 13 | 153,954 | 52 | done |
| Builder 1.2 | 15 | 140,729 | 45 | done |
| Builder 2.1 | 13 | 167,188 | 61 | done |
| Builder 2.2 | 15 | 161,852 | 48 | done |
| Builder 3 | 15 | 154,844 | 63 | done |
| Builder 4.1 | 10 | 160,068 | 69 | done |
| Builder 4.2 | 13 | 186,562 | 74 | done |
| Builder 5 | 22 | 187,462 | 77 | done |
| Builder 6 | 17 | 148,193 | 68 | done |
| Finisher | 22 | 82,732 | 21 | done |
| Phase reviewer | 11 | 161,393 | 36 | done |
| Fixer R1, R7 | 13 | 119,155 | 43 | done |
| Fixer R2 to R6, R8 | 20 | 117,458 | 41 | done |
| Releaser | 14 | 75,697 | 14 | done |
| Deployer | 4 | 70,436 | 11 | done |

## Report

Written by the releaser (2026-12-22).

**Built.** The Blender pipeline (`art/blender/`) and the glTF models in `public/models/`: tiles for
every land type in three variants (two for the Sea), the coast edge pieces, the face-down tile,
units (Human, Warrior, Leader), the camp, village, city, pen and field, all in the tribe colour.
The client loads them once, lays them out under the hex boards of 08, adds the water animation
(off under reduced motion), draws the sea ring, and shows a domestication on its hex (the engine
records the hex; save version 7, protocol 9). Model previews and island screenshots are in the
harness report; the `game-assets` budget is measured and met.

**To try.** Play a match on the finished island: every land type, unit, settlement and
domestication at whole-map and close zoom, at 1280x720 and larger.

**Differences from the phase file.** A domestication shows on the map (Q112.1, hard to undo); the
stats panel and bottom bar changed at small sizes (Q122); see "For the owner's approval" for every
decision and protected change.

**Review.** Findings R1 to R8: R1 to R6 and R8 fixed, R7 settled (15 repeat runs passed, treated as
a one-off load time-out). Details under Finish.

**Checks.** Local `npm run check` and `npm run harness:phase-end` passed on the releaser's run.

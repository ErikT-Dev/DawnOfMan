# Phase 09: 3D art

Status: approved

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

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.

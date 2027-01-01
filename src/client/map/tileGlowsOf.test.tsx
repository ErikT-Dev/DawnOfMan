import { expect, it } from "vitest";
import type { HexKey } from "../../shared/HexKey";
import type { TileToChoose } from "../TileToChoose";
import { tileGlowsOf } from "./tileGlowsOf";

function tileToChoose(at: HexKey, tone: TileToChoose["tone"]): TileToChoose {
  const step = { kind: "send", intent: { type: "finish_scouting", moveTo: at } } as const;
  return { at, label: "Move", action: null, tone, hint: null, step };
}

const TILES = [
  tileToChoose("0,0", "pale"),
  tileToChoose("1,0", "gold"),
  tileToChoose("2,0", "gold"),
];
const CHOICE = { id: "move", sentence: "Click a glowing tile.", tiles: TILES, closedTiles: [] };
const NOTHING = { selected: null, pointed: null, tileChoosing: { choice: null, picked: null } };

it("lights the selected tile, the tiles to choose, the clicked one and the one pointed at in a list", () => {
  const tileChoosing = { choice: CHOICE, picked: TILES[1] ?? null };
  expect(tileGlowsOf({ selected: "5,0", pointed: "4,0", tileChoosing })).toEqual([
    { at: "5,0", look: "selected" },
    { at: "0,0", look: "pale" },
    { at: "1,0", look: "picked" },
    { at: "2,0", look: "gold" },
    { at: "4,0", look: "pointed" },
  ]);
  expect(tileGlowsOf(NOTHING)).toEqual([]);
});

it("lights a tile once: as the one pointed at first, then as one to choose, then as the selected one", () => {
  const tileChoosing = { choice: CHOICE, picked: null };
  const looks = tileGlowsOf({ selected: "1,0", pointed: "2,0", tileChoosing });
  expect(looks).toEqual([
    { at: "0,0", look: "pale" },
    { at: "1,0", look: "gold" },
    { at: "2,0", look: "pointed" },
  ]);
  expect(tileGlowsOf({ ...NOTHING, selected: "1,0", pointed: "1,0" })).toEqual([
    { at: "1,0", look: "pointed" },
  ]);
});

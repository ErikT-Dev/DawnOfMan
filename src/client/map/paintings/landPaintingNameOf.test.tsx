import { describe, expect, it } from "vitest";
import type { FaceUpHexView } from "../../../shared/FaceUpHexView";
import type { HexKey } from "../../../shared/HexKey";
import { LAND_TYPES } from "../../../shared/LAND_TYPES";
import { hexNeighbours } from "../../hexNeighbours";
import { FOG_HEXES } from "../FOG_HEXES";
import { landPaintingNameOf } from "./landPaintingNameOf";
import { MAP_PAINTINGS } from "./MAP_PAINTINGS";

const FOREST: FaceUpHexView = {
  kind: "face_up",
  at: "0,0",
  hex: 1,
  land: "Forest",
  forage: "Food",
  extra: "Nuts",
  effect: {},
  exhaustedBy: null,
  isRecovered: false,
  eventSpot: null,
  needsPlentyChoice: false,
};

describe("landPaintingNameOf", () => {
  it("uses every loaded painting of every land, and no other", () => {
    const loaded = MAP_PAINTINGS.filter(({ layer }) => layer === "land").map(({ name }) => name);
    const used = LAND_TYPES.flatMap((land) =>
      FOG_HEXES.flatMap((at) =>
        [true, false].map((isTaken) => landPaintingNameOf({ ...FOREST, at, land }, isTaken)),
      ),
    );
    expect(new Set(used)).toEqual(new Set(loaded));
  });

  it("never gives two neighbours of one land the same picture, with or without a piece", () => {
    function versionAt(at: HexKey, isTaken: boolean): string | undefined {
      return landPaintingNameOf({ ...FOREST, at }, isTaken)?.replace("-clear", "");
    }
    const alike = FOG_HEXES.flatMap((at) =>
      hexNeighbours(at).filter((next) => versionAt(at, false) === versionAt(next, true)),
    );
    expect(alike).toEqual([]);
  });

  it("clears the middle of the tile for a piece or an event", () => {
    expect(landPaintingNameOf(FOREST, false)).toMatch(/^forest-\d$/u);
    expect(landPaintingNameOf(FOREST, true)).toMatch(/^forest-\d-clear$/u);
    expect(landPaintingNameOf({ ...FOREST, eventSpot: "Plenty" }, false)).toMatch(/-clear$/u);
  });

  it("paints nothing for an undiscovered tile", () => {
    expect(landPaintingNameOf({ kind: "face_down", at: "0,0" }, false)).toBeNull();
  });
});

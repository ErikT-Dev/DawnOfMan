import { describe, expect, it } from "vitest";
import type { FaceUpHexView } from "../../../shared/FaceUpHexView";
import type { HexKey } from "../../../shared/HexKey";
import { LAND_TYPES } from "../../../shared/LAND_TYPES";
import { landPaintingNameOf } from "./landPaintingNameOf";
import { MAP_PAINTINGS } from "./MAP_PAINTINGS";
import { PAINTED_LANDS } from "./PAINTED_LANDS";

const PLACES: ReadonlyArray<HexKey> = ["0,0", "1,0", "2,-1", "-3,2", "4,1", "-2,-2", "0,5", "3,3"];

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
  it("names a loaded painting for every painted land and none for the other lands", () => {
    const loaded = MAP_PAINTINGS.map(({ name }) => name);
    for (const land of LAND_TYPES) {
      const names = PLACES.flatMap((at) =>
        [true, false].map((isTaken) => landPaintingNameOf({ ...FOREST, at, land }, isTaken)),
      );
      const isPainted = PAINTED_LANDS.includes(land);
      expect(names.every((name) => name !== null && loaded.includes(name))).toBe(isPainted);
      expect(names.every((name) => name === null)).toBe(!isPainted);
    }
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

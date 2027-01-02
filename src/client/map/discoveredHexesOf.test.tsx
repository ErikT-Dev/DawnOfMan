import { describe, expect, it } from "vitest";
import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { hexNeighbours } from "../hexNeighbours";
import { discoveredHexesOf } from "./discoveredHexesOf";
import { discoveredSeaOf } from "./discoveredSeaOf";

const DISCOVERED: HexView = {
  kind: "face_up",
  at: "0,0",
  hex: 1,
  land: "Meadows",
  forage: "Food",
  extra: "Nuts",
  effect: {},
  exhaustedBy: null,
  isRecovered: false,
  eventSpot: null,
  needsPlentyChoice: false,
};

function undiscovered(at: HexKey): HexView {
  return { kind: "face_down", at };
}

describe("the discovered hexes", () => {
  it("are none while nothing is discovered whatever the island is", () => {
    expect(discoveredHexesOf([undiscovered("0,0")])).toEqual([]);
    expect(discoveredHexesOf([undiscovered("3,2"), undiscovered("3,3")])).toEqual([]);
  });

  it("are the face-up hexes and the sea next to them, without undiscovered land", () => {
    const hexes = [DISCOVERED, undiscovered("1,0"), undiscovered("2,0")];
    const sea = hexNeighbours("0,0").filter((at) => at !== "1,0");
    expect(discoveredSeaOf(hexes)).toEqual(sea);
    expect(discoveredHexesOf(hexes)).toEqual(["0,0", ...sea]);
  });

  it("are the same whether or not the view names undiscovered land out of sight", () => {
    const inSight = [DISCOVERED, undiscovered("1,0")];
    const farAway = [...inSight, undiscovered("2,0"), undiscovered("5,-3")];
    expect(discoveredHexesOf(farAway)).toEqual(discoveredHexesOf(inSight));
    expect(discoveredSeaOf(farAway)).toEqual(discoveredSeaOf(inSight));
  });

  it("names every sea hex next to two discovered hexes once", () => {
    const sea = discoveredSeaOf([DISCOVERED, { ...DISCOVERED, at: "1,0" }]);
    expect(sea).toHaveLength(8);
    expect(new Set(sea).size).toBe(8);
  });
});

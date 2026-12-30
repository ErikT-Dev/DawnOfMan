import { describe, expect, it } from "vitest";
import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { hexNeighbours } from "../hexNeighbours";
import { discoveredSeaOf } from "./discoveredSeaOf";
import { FOG_HEXES } from "./FOG_HEXES";
import { foggedHexesOf } from "./foggedHexesOf";
import { outermostSeaOf } from "./outermostSeaOf";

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

describe("the fog", () => {
  it("covers the same 169 hexes while nothing is discovered whatever the island is", () => {
    expect(FOG_HEXES).toHaveLength(169);
    expect(foggedHexesOf([undiscovered("0,0")])).toEqual(FOG_HEXES);
    expect(foggedHexesOf([undiscovered("3,2"), undiscovered("3,3")])).toEqual(FOG_HEXES);
  });

  it("opens over a discovered hex and the sea next to it and stays over undiscovered land", () => {
    const hexes = [DISCOVERED, undiscovered("1,0"), undiscovered("2,0")];
    const sea = hexNeighbours("0,0").filter((at) => at !== "1,0");
    expect(discoveredSeaOf(hexes)).toEqual(sea);
    const fogged = foggedHexesOf(hexes);
    expect(fogged).toHaveLength(169 - 1 - sea.length);
    expect(fogged).toEqual(expect.arrayContaining(["1,0", "2,0"]));
  });

  it("is the same whether or not the view names undiscovered land out of sight", () => {
    const inSight = [DISCOVERED, undiscovered("1,0")];
    const farAway = [...inSight, undiscovered("2,0"), undiscovered("5,-3")];
    expect(foggedHexesOf(farAway)).toEqual(foggedHexesOf(inSight));
    expect(discoveredSeaOf(farAway)).toEqual(discoveredSeaOf(inSight));
  });

  it("names the sea that has neither fog nor water on its far side", () => {
    expect(outermostSeaOf([DISCOVERED, { ...DISCOVERED, at: "5,0" }])).toEqual([]);
    const outermost = outermostSeaOf([DISCOVERED, { ...DISCOVERED, at: "6,0" }]);
    expect([...outermost].sort()).toEqual(["6,1", "7,-1", "7,0"]);
  });

  it("names every sea hex next to two discovered hexes once", () => {
    const sea = discoveredSeaOf([DISCOVERED, { ...DISCOVERED, at: "1,0" }]);
    expect(sea).toHaveLength(8);
    expect(new Set(sea).size).toBe(8);
  });
});

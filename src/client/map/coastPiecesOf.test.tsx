import { describe, expect, it } from "vitest";
import type { FaceUpHexView } from "../../shared/FaceUpHexView";
import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import type { LandType } from "../../shared/LandType";
import { coastPiecesOf } from "./coastPiecesOf";

function faceUp(at: HexKey, land: LandType): FaceUpHexView {
  return {
    kind: "face_up",
    at,
    hex: 1,
    land,
    forage: "Food",
    extra: "Waterbody",
    effect: { Food: 2 },
    exhaustedBy: null,
    isRecovered: false,
    eventSpot: null,
    needsPlentyChoice: false,
  };
}

const ISLAND: ReadonlyArray<HexView> = [
  faceUp("0,0", "Forest"),
  faceUp("1,0", "Sea"),
  { kind: "face_down", at: "1,-1" },
  faceUp("0,-1", "Meadows"),
  faceUp("-1,0", "Taiga"),
  faceUp("-1,1", "Wetlands"),
  faceUp("0,1", "Highlands"),
];

function sidesOf(at: HexKey): ReadonlyArray<HexKey> {
  return coastPiecesOf(ISLAND)
    .filter((piece) => piece.at === at)
    .map((piece) => piece.towards);
}

describe("coastPiecesOf", () => {
  it("lays a shore on a land hex's edges facing a face-up Sea hex only, among island hexes", () => {
    expect(sidesOf("0,0")).toEqual(["1,0"]);
  });

  it("lays a shore on a land hex's edges facing the outside of the island", () => {
    expect(sidesOf("0,-1")).toEqual(["1,-2", "0,-2", "-1,-1"]);
  });

  it("lays no shore on a Sea hex or a face-down hex", () => {
    expect([...sidesOf("1,0"), ...sidesOf("1,-1")]).toEqual([]);
  });

  it("picks one of the three coast pieces for every edge, the same on every call", () => {
    const models = coastPiecesOf(ISLAND).map((piece) => piece.model);
    expect(models.every((model) => ["coast-1", "coast-2", "coast-3"].includes(model))).toBe(true);
    expect(coastPiecesOf(ISLAND).map((piece) => piece.model)).toEqual(models);
  });
});

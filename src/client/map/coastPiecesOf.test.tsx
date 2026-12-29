import { describe, expect, it } from "vitest";
import type { FaceUpHexView } from "../../shared/FaceUpHexView";
import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import type { LandType } from "../../shared/LandType";
import type { CoastLayer } from "./CoastLayer";
import { coastPiecesOf } from "./coastPiecesOf";
import { coastOrderOf } from "./paintings/coastOrderOf";
import { MAP_PAINTINGS } from "./paintings/MAP_PAINTINGS";
import { tileOrderOf } from "./paintings/tileOrderOf";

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

function paintingsAt(at: HexKey, layer: CoastLayer): ReadonlyArray<string> {
  return coastPiecesOf(ISLAND)
    .filter((piece) => piece.at === at && piece.layer === layer)
    .map(({ painting }) => painting.replace(/-\d$/u, ""));
}

describe("coastPiecesOf", () => {
  it("lays a beach on a land hex only along its sides to a face-up Sea hex", () => {
    expect(paintingsAt("0,0", "beach")).toEqual(["beach-east"]);
  });

  it("lays a beach on a land hex along its sides to the outside of the island", () => {
    expect(paintingsAt("0,-1", "beach")).toEqual([
      "beach-north-east",
      "beach-north-west",
      "beach-west",
    ]);
  });

  it("lays shallows and a shore in the water, along the side where the land is", () => {
    expect(paintingsAt("1,0", "shallows")).toEqual(["shallows-west", "shallows-south-west"]);
    expect(paintingsAt("1,0", "shore")).toEqual(["shore-west", "shore-south-west"]);
  });

  it("lays nothing on or beside a face-down hex for its sake", () => {
    expect(coastPiecesOf(ISLAND).filter(({ at }) => at === "1,-1")).toEqual([]);
    expect(paintingsAt("0,0", "beach")).not.toContain("beach-north-east");
    expect(coastPiecesOf([{ kind: "face_down", at: "0,0" }])).toEqual([]);
  });

  it("gives every painting its own place in the drawing order", () => {
    const orders = coastPiecesOf(ISLAND).map(
      (piece) => coastOrderOf(piece) + tileOrderOf(piece.at),
    );
    expect(new Set(orders).size).toBe(orders.length);
  });

  it("uses only loaded paintings, and the same ones on every call", () => {
    const loaded = MAP_PAINTINGS.map(({ name }) => name);
    const used = coastPiecesOf(ISLAND).map(({ painting }) => painting);
    expect(used.filter((name) => !loaded.includes(name))).toEqual([]);
    expect(coastPiecesOf(ISLAND).map(({ painting }) => painting)).toEqual(used);
  });
});

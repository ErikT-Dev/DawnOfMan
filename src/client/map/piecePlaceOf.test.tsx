import { describe, expect, it } from "vitest";
import type { HexPiece } from "./HexPiece";
import { piecePlaceOf } from "./piecePlaceOf";

function placesOn(pieces: ReadonlyArray<HexPiece>): ReadonlyArray<string> {
  return [...pieces.keys()].map((index) => piecePlaceOf(index, pieces).join(","));
}

describe("piecePlaceOf", () => {
  it("stands a lone piece in the middle of its hex", () => {
    expect(placesOn(["unit"])).toEqual(["0,-0.05"]);
    expect(placesOn(["settlement"])).toEqual(["0,-0.15"]);
    expect(placesOn(["domestication"])).toEqual(["0,-0.15"]);
  });

  it("puts a settlement or domestication on the right half and a unit on the left", () => {
    expect(placesOn(["settlement", "unit"])).toEqual(["0.38,-0.12", "-0.42,-0.1"]);
    expect(placesOn(["domestication", "unit"])).toEqual(["0.38,-0.12", "-0.42,-0.1"]);
    expect(placesOn(["settlement", "domestication"])).toEqual(["0.38,-0.12", "-0.42,-0.1"]);
  });

  it("puts a settlement and a domestication on the halves and a unit in front of them", () => {
    expect(placesOn(["settlement", "domestication", "unit"])).toEqual([
      "0.38,-0.12",
      "-0.42,-0.1",
      "0,0.2",
    ]);
  });

  it("gives two tribes' domestications on one hex a place each", () => {
    expect(placesOn(["domestication", "domestication"])).toEqual(["0.38,-0.12", "-0.42,-0.1"]);
    expect(placesOn(["settlement", "domestication", "domestication", "unit"])).toEqual([
      "0.38,-0.12",
      "-0.42,-0.1",
      "0,-0.5",
      "0,0.2",
    ]);
  });
});

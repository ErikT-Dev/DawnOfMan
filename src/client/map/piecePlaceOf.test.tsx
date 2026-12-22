import { describe, expect, it } from "vitest";
import type { HexPiece } from "./HexPiece";
import { piecePlaceOf } from "./piecePlaceOf";

function placesOn(pieces: ReadonlyArray<HexPiece>): ReadonlyArray<string> {
  return pieces.map((piece) => piecePlaceOf(piece, pieces).join(","));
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

  it("gives each of three pieces on one hex a place of its own", () => {
    const places = placesOn(["settlement", "domestication", "unit"]);
    expect(new Set(places).size).toBe(3);
  });
});

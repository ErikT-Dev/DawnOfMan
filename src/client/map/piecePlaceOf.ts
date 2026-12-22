import type { HexPiece } from "./HexPiece";

type Place = readonly [number, number];

const UNIT_ALONE: Place = [0, -0.05];
const HOLDING_ALONE: Place = [0, -0.15];
const HOLDING_PLACES: ReadonlyArray<Place> = [
  [0.38, -0.12],
  [-0.42, -0.1],
  [0, -0.5],
];
const LEFT_HALF: Place = [-0.42, -0.1];
const IN_FRONT: Place = [0, 0.2];

function holdingPlaceOf(holdingIndex: number): Place {
  return HOLDING_PLACES[Math.min(holdingIndex, HOLDING_PLACES.length - 1)] ?? HOLDING_ALONE;
}

export function piecePlaceOf(index: number, piecesOnHex: ReadonlyArray<HexPiece>): Place {
  const piece = piecesOnHex[index];
  if (piecesOnHex.length <= 1) {
    return piece === "unit" ? UNIT_ALONE : HOLDING_ALONE;
  }
  const holdings = piecesOnHex.filter((candidate) => candidate !== "unit").length;
  if (piece === "unit") {
    return holdings > 1 ? IN_FRONT : LEFT_HALF;
  }
  return holdingPlaceOf(index);
}

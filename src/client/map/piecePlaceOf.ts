import type { HexPiece } from "./HexPiece";

type Place = readonly [number, number];

const UNIT_ALONE: Place = [0, -0.05];
const HOLDING_ALONE: Place = [0, -0.15];
const RIGHT_HALF: Place = [0.38, -0.12];
const LEFT_HALF: Place = [-0.42, -0.1];
const IN_FRONT: Place = [0, 0.2];

export function piecePlaceOf(piece: HexPiece, piecesOnHex: ReadonlyArray<HexPiece>): Place {
  if (piecesOnHex.length <= 1) {
    return piece === "unit" ? UNIT_ALONE : HOLDING_ALONE;
  }
  switch (piece) {
    case "settlement":
      return RIGHT_HALF;
    case "domestication":
      return piecesOnHex.includes("settlement") ? LEFT_HALF : RIGHT_HALF;
    case "unit":
      return piecesOnHex.length > 2 ? IN_FRONT : LEFT_HALF;
  }
}

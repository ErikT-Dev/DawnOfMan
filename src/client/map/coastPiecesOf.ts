import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { hexNeighbours } from "../hexNeighbours";
import type { CoastPiece } from "./CoastPiece";
import { stableHashOf } from "./stableHashOf";
import { variantNameOf } from "./variantNameOf";

const COAST_VARIANTS = 3;

function isLand(hex: HexView): boolean {
  return hex.kind === "face_up" && hex.land !== "Sea";
}

function hasCoastTowards(hexes: ReadonlyArray<HexView>, neighbour: HexKey): boolean {
  const found = hexes.find((hex) => hex.at === neighbour);
  return found === undefined || (found.kind === "face_up" && found.land === "Sea");
}

function coastPiecesAround(hexes: ReadonlyArray<HexView>, at: HexKey): ReadonlyArray<CoastPiece> {
  const hash = stableHashOf(at);
  return hexNeighbours(at).flatMap((towards, side) =>
    hasCoastTowards(hexes, towards)
      ? [{ at, towards, model: variantNameOf("coast", COAST_VARIANTS, hash + side) }]
      : [],
  );
}

export function coastPiecesOf(hexes: ReadonlyArray<HexView>): ReadonlyArray<CoastPiece> {
  return hexes.filter(isLand).flatMap((hex) => coastPiecesAround(hexes, hex.at));
}

import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { hexNeighbours } from "../hexNeighbours";
import type { CoastLayer } from "./CoastLayer";
import type { CoastPiece } from "./CoastPiece";
import { discoveredLandOf } from "./discoveredLandOf";
import { COAST_PAINTING_VERSIONS } from "./paintings/COAST_PAINTING_VERSIONS";
import { coastPaintingNameOf } from "./paintings/coastPaintingNameOf";
import { stableHashOf } from "./stableHashOf";
import { TILE_SIDES } from "./TILE_SIDES";
import type { TileSide } from "./TileSide";

function isWater(hexes: ReadonlyArray<HexView>, at: HexKey): boolean {
  const found = hexes.find((hex) => hex.at === at);
  return found === undefined || (found.kind === "face_up" && found.land === "Sea");
}

function coastPieceOf(at: HexKey, layer: CoastLayer, side: TileSide, version: number): CoastPiece {
  return { at, side, layer, painting: coastPaintingNameOf(layer, side, version) };
}

function coastPiecesAround(hexes: ReadonlyArray<HexView>, land: HexKey): ReadonlyArray<CoastPiece> {
  const neighbours = hexNeighbours(land);
  return TILE_SIDES.flatMap((side, index): ReadonlyArray<CoastPiece> => {
    const water = neighbours[index];
    const sideOfWater = TILE_SIDES[(index + 3) % TILE_SIDES.length];
    if (water === undefined || sideOfWater === undefined || !isWater(hexes, water)) {
      return [];
    }
    const version = 1 + ((stableHashOf(land) + index) % COAST_PAINTING_VERSIONS.length);
    return [
      coastPieceOf(water, "shallows", sideOfWater, version),
      coastPieceOf(water, "shore", sideOfWater, version),
      coastPieceOf(land, "beach", side, version),
    ];
  });
}

export function coastPiecesOf(hexes: ReadonlyArray<HexView>): ReadonlyArray<CoastPiece> {
  return discoveredLandOf(hexes).flatMap((land) => coastPiecesAround(hexes, land));
}

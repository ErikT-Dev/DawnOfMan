import type { HexKey } from "../shared/HexKey";
import { hexNeighbours } from "./hexNeighbours";
import type { MapHex } from "./MapHex";

export function isHexInSight(hexes: ReadonlyArray<MapHex>, at: HexKey): boolean {
  const places = [at, ...hexNeighbours(at)];
  return hexes.some((hex) => hex.isFaceUp && places.includes(hex.at));
}

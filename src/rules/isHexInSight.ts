import type { HexKey } from "../shared/HexKey";
import { hexNeighbours } from "./hexNeighbours";
import type { MapHex } from "./MapHex";

export function isHexInSight(hexes: ReadonlyArray<MapHex>, at: HexKey): boolean {
  if (hexes.some((hex) => hex.at === at && hex.isFaceUp)) {
    return true;
  }
  const neighbours = hexNeighbours(at);
  return hexes.some((hex) => hex.isFaceUp && neighbours.includes(hex.at));
}

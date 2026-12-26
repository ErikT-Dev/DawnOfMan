import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { hexNeighbours } from "../hexNeighbours";

export function discoveredSeaOf(hexes: ReadonlyArray<HexView>): ReadonlyArray<HexKey> {
  const island = new Set(hexes.map((hex) => hex.at));
  const aroundDiscovered = hexes
    .filter((hex) => hex.kind === "face_up")
    .flatMap((hex) => hexNeighbours(hex.at));
  return [...new Set(aroundDiscovered)].filter((at) => !island.has(at));
}

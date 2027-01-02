import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { discoveredSeaOf } from "./discoveredSeaOf";

export function discoveredHexesOf(hexes: ReadonlyArray<HexView>): ReadonlyArray<HexKey> {
  return [
    ...hexes.filter((hex) => hex.kind === "face_up").map((hex) => hex.at),
    ...discoveredSeaOf(hexes),
  ];
}

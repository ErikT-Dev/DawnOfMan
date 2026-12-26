import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { discoveredSeaOf } from "./discoveredSeaOf";
import { FOG_HEXES } from "./FOG_HEXES";

export function foggedHexesOf(hexes: ReadonlyArray<HexView>): ReadonlyArray<HexKey> {
  const discovered = new Set([
    ...hexes.filter((hex) => hex.kind === "face_up").map((hex) => hex.at),
    ...discoveredSeaOf(hexes),
  ]);
  return FOG_HEXES.filter((at) => !discovered.has(at));
}

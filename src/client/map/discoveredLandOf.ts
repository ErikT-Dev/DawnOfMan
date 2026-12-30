import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";

export function discoveredLandOf(hexes: ReadonlyArray<HexView>): ReadonlyArray<HexKey> {
  return hexes.filter((hex) => hex.kind === "face_up" && hex.land !== "Sea").map(({ at }) => at);
}

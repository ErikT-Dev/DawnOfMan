import { hexDistance } from "./hexDistance";
import type { HexMatch } from "./HexMatch";
import { hexMatches } from "./hexMatches";
import type { MapHex } from "./MapHex";
import type { Tribe } from "./Tribe";

export function isHexConnectedTo(
  tribe: Tribe,
  hex: MapHex,
  hexes: ReadonlyArray<MapHex>,
  match: HexMatch | null,
): boolean {
  return (
    match === null ||
    hexes.some(
      (other) =>
        other.isFaceUp && hexMatches(tribe, other, match) && hexDistance(other.at, hex.at) <= 1,
    )
  );
}

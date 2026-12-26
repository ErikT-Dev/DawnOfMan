import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TileSearchName } from "./TileSearchName";

export function tilesWithAnyOf(
  { hexes, own }: PlayerView,
  wanted: ReadonlyArray<TileSearchName>,
): ReadonlyArray<HexKey> {
  return hexes.flatMap((hex) => {
    if (hex.kind !== "face_up") {
      return [];
    }
    const effect = own.hexes.find(({ at }) => at === hex.at)?.effect ?? hex.effect;
    const gains = HEX_EFFECT_NAMES.filter((name) => (effect[name] ?? 0) > 0);
    const found: ReadonlyArray<TileSearchName> = [hex.extra, ...gains];
    return found.some((name) => wanted.includes(name)) ? [hex.at] : [];
  });
}

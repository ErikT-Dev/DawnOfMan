import type { HexEffect } from "../shared/HexEffect";
import { hexMatches } from "./hexMatches";
import { isHexConnectedTo } from "./isHexConnectedTo";
import type { MapHex } from "./MapHex";
import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

export function techForageGainsOf(
  tribe: Tribe,
  hex: MapHex,
  hexes: ReadonlyArray<MapHex>,
  effects: ReadonlyArray<TechEffect> = techEffectsOf(tribe),
): ReadonlyArray<HexEffect> {
  return effects
    .filter((effect) => effect.kind === "forage_bonus")
    .filter(
      ({ hexes: matched, connectedTo }) =>
        hexMatches(tribe, hex, matched) && isHexConnectedTo(tribe, hex, hexes, connectedTo),
    )
    .map(({ gain }) => gain);
}

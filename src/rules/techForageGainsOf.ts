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
  return effects.flatMap((effect) =>
    effect.kind === "forage_bonus" &&
    hexMatches(tribe, hex, effect.hexes) &&
    isHexConnectedTo(tribe, hex, hexes, effect.connectedTo)
      ? [effect.gain]
      : [],
  );
}

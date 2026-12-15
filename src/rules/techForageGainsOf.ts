import type { HexEffect } from "../shared/HexEffect";
import { hexMatches } from "./hexMatches";
import { isHexConnectedTo } from "./isHexConnectedTo";
import type { MapHex } from "./MapHex";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

export function techForageGainsOf(
  tribe: Tribe,
  hex: MapHex,
  hexes: ReadonlyArray<MapHex>,
): ReadonlyArray<HexEffect> {
  return techEffectsOf(tribe).flatMap((effect) =>
    effect.kind === "forage_bonus" &&
    hexMatches(tribe, hex, effect.hexes) &&
    isHexConnectedTo(tribe, hex, hexes, effect.connectedTo)
      ? [effect.gain]
      : [],
  );
}

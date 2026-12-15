import type { HexEffect } from "../shared/HexEffect";
import { hexDistance } from "./hexDistance";
import type { HexMatch } from "./HexMatch";
import { hexMatches } from "./hexMatches";
import type { MapHex } from "./MapHex";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

function isConnectedTo(
  tribe: Tribe,
  hex: MapHex,
  hexes: ReadonlyArray<MapHex>,
  match: HexMatch | null,
): boolean {
  return (
    match === null ||
    hexes.some((other) => hexDistance(other.at, hex.at) <= 1 && hexMatches(tribe, other, match))
  );
}

export function techForageGainsOf(
  tribe: Tribe,
  hex: MapHex,
  hexes: ReadonlyArray<MapHex>,
): ReadonlyArray<HexEffect> {
  return techEffectsOf(tribe).flatMap((effect) =>
    effect.kind === "forage_bonus" &&
    hexMatches(tribe, hex, effect.hexes) &&
    isConnectedTo(tribe, hex, hexes, effect.connectedTo)
      ? [effect.gain]
      : [],
  );
}

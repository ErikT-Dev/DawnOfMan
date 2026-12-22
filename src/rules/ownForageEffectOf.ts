import type { HexEffect } from "../shared/HexEffect";
import { forageEffectOf } from "./forageEffectOf";
import { hexForagedBy } from "./hexForagedBy";
import { sumOfHexEffects } from "./sumOfHexEffects";
import type { MapHex } from "./MapHex";
import type { TechEffect } from "./TechEffect";
import { techForageGainsOf } from "./techForageGainsOf";
import type { Tribe } from "./Tribe";

export function ownForageEffectOf(
  tribe: Tribe,
  hex: MapHex,
  hexes: ReadonlyArray<MapHex>,
  effects: ReadonlyArray<TechEffect>,
): HexEffect {
  const foraged = hexForagedBy(tribe, hex);
  const printedForTribe = forageEffectOf(tribe, foraged);
  const gains = techForageGainsOf(tribe, foraged, hexes, effects);
  return gains.length === 0 ? printedForTribe : sumOfHexEffects([printedForTribe, ...gains]);
}

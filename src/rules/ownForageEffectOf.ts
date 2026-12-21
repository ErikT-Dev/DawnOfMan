import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";
import { forageEffectOf } from "./forageEffectOf";
import { hexForagedBy } from "./hexForagedBy";
import type { MapHex } from "./MapHex";
import type { TechEffect } from "./TechEffect";
import { techForageGainsOf } from "./techForageGainsOf";
import type { Tribe } from "./Tribe";

function sumOfEffects(effects: ReadonlyArray<HexEffect>): HexEffect {
  return Object.fromEntries(
    HEX_EFFECT_NAMES.flatMap((name) => {
      const amounts = effects.flatMap((effect) => {
        const amount = effect[name];
        return amount === undefined ? [] : [amount];
      });
      return amounts.length === 0
        ? []
        : [[name, amounts.reduce((total, amount) => total + amount, 0)] as const];
    }),
  );
}

export function ownForageEffectOf(
  tribe: Tribe,
  hex: MapHex,
  hexes: ReadonlyArray<MapHex>,
  effects: ReadonlyArray<TechEffect>,
): HexEffect {
  const foraged = hexForagedBy(tribe, hex);
  const printedForTribe = forageEffectOf(tribe, foraged);
  const gains = techForageGainsOf(tribe, foraged, hexes, effects);
  return gains.length === 0 ? printedForTribe : sumOfEffects([printedForTribe, ...gains]);
}

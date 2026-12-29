import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";

function amountIn(effects: ReadonlyArray<HexEffect>, name: HexEffectName): number | undefined {
  return effects.reduce<number | undefined>((sum, effect) => {
    const amount = effect[name];
    return amount === undefined ? sum : (sum ?? 0) + amount;
  }, undefined);
}

export function sumOfHexEffects(effects: ReadonlyArray<HexEffect>): HexEffect {
  return Object.fromEntries(
    HEX_EFFECT_NAMES.flatMap((name): ReadonlyArray<readonly [HexEffectName, number]> => {
      const amount = amountIn(effects, name);
      return amount === undefined ? [] : [[name, amount]];
    }),
  );
}

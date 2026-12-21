import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";

function addHexEffect(total: HexEffect, effect: HexEffect): HexEffect {
  return HEX_EFFECT_NAMES.reduce<HexEffect>((sum, name) => {
    const amount = effect[name];
    return amount === undefined ? sum : { ...sum, [name]: (sum[name] ?? 0) + amount };
  }, total);
}

export function sumOfHexEffects(effects: ReadonlyArray<HexEffect>): HexEffect {
  return effects.reduce<HexEffect>(addHexEffect, {});
}

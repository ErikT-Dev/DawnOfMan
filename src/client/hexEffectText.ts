import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";

function signedAmount(amount: number): string {
  return amount > 0 ? `+${String(amount)}` : String(amount);
}

export function hexEffectText(effect: HexEffect): string {
  const parts = HEX_EFFECT_NAMES.flatMap((name) => {
    const amount = effect[name];
    return amount === undefined || amount === 0 ? [] : [`${signedAmount(amount)} ${name}`];
  });
  return parts.length === 0 ? "Nothing" : parts.join(", ");
}

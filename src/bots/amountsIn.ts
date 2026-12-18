import type { HexEffect } from "../shared/HexEffect";
import { isHexEffectName } from "./isHexEffectName";

const AMOUNT = /([+-])(\d+) (\w+)/gu;

export function amountsIn(text: string, sign: "+" | "-"): HexEffect {
  return [...text.matchAll(AMOUNT)].reduce<HexEffect>((amounts, [, found, amount, name]) => {
    if (found !== sign || name === undefined || !isHexEffectName(name)) {
      return amounts;
    }
    return { ...amounts, [name]: (amounts[name] ?? 0) + Number(amount) };
  }, {});
}

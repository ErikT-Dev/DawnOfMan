import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import { heldAmountOf } from "../shared/heldAmountOf";
import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";
import { costIn } from "./costIn";
import { HEALTH_LEFT_AFTER_PAYING } from "./HEALTH_LEFT_AFTER_PAYING";
import type { MissingFoodRule } from "./MissingFoodRule";
import type { Tribe } from "./Tribe";

function canPayAmount(tribe: Tribe, name: HexEffectName, amount: number): boolean {
  const amountKept = name === "Health" ? HEALTH_LEFT_AFTER_PAYING : 0;
  return amount === 0 || heldAmountOf(tribe, name) - amount >= amountKept;
}

export function realPriceOf(
  tribe: Tribe,
  effect: HexEffect,
  missingFoodRule: MissingFoodRule,
): HexEffect | undefined {
  const missingFood = Math.max(0, costIn(effect, "Food") - tribe.food);
  if (missingFood > 0 && missingFoodRule === "cannot_pay") {
    return undefined;
  }
  const amounts = HEX_EFFECT_NAMES.map((name) => {
    const cost = costIn(effect, name);
    if (name === "Food") {
      return { name, amount: cost - missingFood };
    }
    return { name, amount: name === "Health" ? cost + missingFood : cost };
  });
  return amounts.every(({ name, amount }) => canPayAmount(tribe, name, amount))
    ? Object.fromEntries(
        amounts.filter(({ amount }) => amount > 0).map(({ name, amount }) => [name, -amount]),
      )
    : undefined;
}

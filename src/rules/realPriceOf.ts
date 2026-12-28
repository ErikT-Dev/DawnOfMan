import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import { heldAmountOf } from "../shared/heldAmountOf";
import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";
import type { MissingFoodRule } from "./MissingFoodRule";
import type { Tribe } from "./Tribe";

const HEALTH_LEFT_AFTER_PAYING = 1;

function costOf(effect: HexEffect, name: HexEffectName): number {
  return Math.max(0, -(effect[name] ?? 0));
}

function canPayAmount(tribe: Tribe, name: HexEffectName, amount: number): boolean {
  const amountKept = name === "Health" ? HEALTH_LEFT_AFTER_PAYING : 0;
  return amount === 0 || heldAmountOf(tribe, name) - amount >= amountKept;
}

export function realPriceOf(
  tribe: Tribe,
  effect: HexEffect,
  missingFoodRule: MissingFoodRule,
): HexEffect | undefined {
  const missingFood = Math.max(0, costOf(effect, "Food") - tribe.food);
  if (missingFood > 0 && missingFoodRule === "cannot_pay") {
    return undefined;
  }
  const amounts = HEX_EFFECT_NAMES.map((name) => {
    const cost = costOf(effect, name);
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

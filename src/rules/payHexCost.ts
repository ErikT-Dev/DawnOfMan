import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { loseHealth } from "./loseHealth";
import type { MissingFoodRule } from "./MissingFoodRule";
import { realPriceOf } from "./realPriceOf";
import type { Tribe } from "./Tribe";

function paid(tribe: Tribe, name: HexEffectName, amount: number): Tribe {
  switch (name) {
    case "Food":
      return { ...tribe, food: tribe.food - amount };
    case "Health":
      return loseHealth(tribe, amount);
    case "Action":
      return { ...tribe, action: tribe.action - amount };
    case "Influence":
      return { ...tribe, influence: tribe.influence - amount };
    case "Strength":
      return { ...tribe, strength: tribe.strength - amount };
    case "Opportunity":
    case "Skill":
    case "Culture":
    case "Morale":
    case "Production":
    case "Idea":
    case "Birth":
      return { ...tribe, resources: { ...tribe.resources, [name]: tribe.resources[name] - amount } };
  }
}

export function payHexCost(
  tribe: Tribe,
  effect: HexEffect,
  missingFoodRule: MissingFoodRule = "paid_in_health",
): Result<Tribe, ReasonCode> {
  const price = realPriceOf(tribe, effect, missingFoodRule);
  if (price === undefined) {
    return { ok: false, error: "cannot_pay" };
  }
  return {
    ok: true,
    value: HEX_EFFECT_NAMES.reduce(
      (paying, name) => {
        const amount = -(price[name] ?? 0);
        return amount === 0 ? paying : paid(paying, name, amount);
      },
      tribe,
    ),
  };
}

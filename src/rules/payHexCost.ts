import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import { heldAmountOf } from "../shared/heldAmountOf";
import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { loseHealth } from "./loseHealth";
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

export function payHexCost(tribe: Tribe, effect: HexEffect): Result<Tribe, ReasonCode> {
  const costs = HEX_EFFECT_NAMES.filter((name) => (effect[name] ?? 0) < 0);
  if (costs.some((name) => heldAmountOf(tribe, name) < -(effect[name] ?? 0))) {
    return { ok: false, error: "cannot_pay" };
  }
  return {
    ok: true,
    value: costs.reduce((paying, name) => paid(paying, name, -(effect[name] ?? 0)), tribe),
  };
}

import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import { heldAmountOf } from "../shared/heldAmountOf";
import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";
import type { TribeView } from "../shared/TribeView";
import { missingFoodFor } from "./missingFoodFor";

const HEALTH_KEPT = 4;

function totalOf(costs: ReadonlyArray<HexEffect>, name: HexEffectName): number {
  return costs.reduce((total, cost) => total + (cost[name] ?? 0), 0);
}

export function canPayKeepingHealth(
  tribe: TribeView,
  costs: ReadonlyArray<HexEffect>,
  healthKept = HEALTH_KEPT,
): boolean {
  const missingFood = missingFoodFor(tribe, totalOf(costs, "Food"));
  return HEX_EFFECT_NAMES.every((name) => {
    if (name === "Food") {
      return true;
    }
    const amount = totalOf(costs, name) - (name === "Health" ? missingFood : 0);
    const lowest = name === "Health" ? healthKept : 0;
    return amount >= 0 || heldAmountOf(tribe, name) + amount >= lowest;
  });
}

import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import { heldAmountOf } from "../shared/heldAmountOf";
import type { HexEffect } from "../shared/HexEffect";
import type { TribeView } from "../shared/TribeView";

const HEALTH_KEPT = 4;

export function canPayKeepingHealth(tribe: TribeView, costs: ReadonlyArray<HexEffect>): boolean {
  return HEX_EFFECT_NAMES.every((name) => {
    const amount = costs.reduce((total, cost) => total + (cost[name] ?? 0), 0);
    const lowest = name === "Health" ? HEALTH_KEPT : 0;
    return amount >= 0 || heldAmountOf(tribe, name) + amount >= lowest;
  });
}

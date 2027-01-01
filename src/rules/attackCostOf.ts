import { ATTACK_COST } from "../shared/ATTACK_COST";
import { CONQUEST_COST } from "../shared/CONQUEST_COST";
import type { HexEffect } from "../shared/HexEffect";
import type { AttackAction } from "./AttackAction";
import { sumOfHexEffects } from "./sumOfHexEffects";

export function attackCostOf({ settlement }: Pick<AttackAction, "settlement">): HexEffect {
  return settlement === undefined ? ATTACK_COST : sumOfHexEffects([ATTACK_COST, CONQUEST_COST]);
}

import type { HexKey } from "../shared/HexKey";
import { SETTLEMENT_LEVELS } from "../shared/SETTLEMENT_LEVELS";
import { isConnectedToSettlement } from "./isConnectedToSettlement";
import { settlementStrengthBonusOf } from "./settlementStrengthBonusOf";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";
import { villageStrengthBonusOf } from "./villageStrengthBonusOf";

type SettledTribe = Pick<Tribe, "settlements" | "influenceCount" | "cards" | "complete">;

function connectedTechBonusOf(tribe: SettledTribe, at: HexKey): number {
  if (!isConnectedToSettlement(tribe, at, SETTLEMENT_LEVELS)) {
    return 0;
  }
  return techEffectsOf(tribe).reduce(
    (bonus, effect) =>
      effect.kind === "combat_bonus" && effect.units === "connected to settlement"
        ? bonus + effect.amount
        : bonus,
    0,
  );
}

export function settlementBonusesOf(tribe: SettledTribe, at: HexKey): number {
  return (
    settlementStrengthBonusOf(tribe, at) +
    villageStrengthBonusOf(tribe, at) +
    connectedTechBonusOf(tribe, at)
  );
}

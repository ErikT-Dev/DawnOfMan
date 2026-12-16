import type { HexKey } from "../shared/HexKey";
import { settlementStrengthBonusOf } from "./settlementStrengthBonusOf";
import type { Tribe } from "./Tribe";
import { villageStrengthBonusOf } from "./villageStrengthBonusOf";

export function settlementBonusesOf(tribe: Pick<Tribe, "settlements" | "influenceCount">, at: HexKey): number {
  return settlementStrengthBonusOf(tribe, at) + villageStrengthBonusOf(tribe, at);
}

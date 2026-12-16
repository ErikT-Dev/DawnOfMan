import type { HexKey } from "../shared/HexKey";
import { isConnectedToSettlement } from "./isConnectedToSettlement";
import { LEVELS_WITH_VILLAGE_EFFECTS } from "./LEVELS_WITH_VILLAGE_EFFECTS";
import type { Tribe } from "./Tribe";
import { VILLAGE_STRENGTH_BONUS } from "./VILLAGE_STRENGTH_BONUS";

export function villageStrengthBonusOf(tribe: Pick<Tribe, "settlements">, at: HexKey): number {
  return isConnectedToSettlement(tribe, at, LEVELS_WITH_VILLAGE_EFFECTS) ? VILLAGE_STRENGTH_BONUS : 0;
}

import { countBonusOf } from "./countBonusOf";
import type { Tribe } from "./Tribe";

export function actionCountOf(
  tribe: Pick<Tribe, "units" | "upgrades" | "cards" | "complete" | "purchases" | "settlements">,
): number {
  return tribe.units.length + tribe.upgrades.Action + countBonusOf(tribe, "action_count");
}

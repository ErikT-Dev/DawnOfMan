import type { Tribe } from "./Tribe";

export function actionCountOf(tribe: Pick<Tribe, "units" | "upgrades">): number {
  return tribe.units.length + tribe.upgrades.Action;
}

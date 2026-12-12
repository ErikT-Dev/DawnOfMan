import type { Tribe } from "./Tribe";

export function actionCountOf(tribe: Pick<Tribe, "units">): number {
  return tribe.units.length;
}

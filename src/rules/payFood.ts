import { loseHealth } from "./loseHealth";
import type { Tribe } from "./Tribe";

export function payFood(tribe: Tribe, amount: number): Tribe {
  const paid = Math.min(tribe.food, amount);
  return loseHealth({ ...tribe, food: tribe.food - paid }, amount - paid);
}

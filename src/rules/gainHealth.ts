import { healthLimitOf } from "./healthLimitOf";
import type { Tribe } from "./Tribe";

export function gainHealth(tribe: Tribe, amount: number): Tribe {
  return { ...tribe, health: Math.min(healthLimitOf(tribe), tribe.health + amount) };
}

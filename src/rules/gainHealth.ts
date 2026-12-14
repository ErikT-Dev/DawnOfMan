import type { Tribe } from "./Tribe";

export function gainHealth(tribe: Tribe, amount: number): Tribe {
  return { ...tribe, health: Math.min(tribe.healthLimit, tribe.health + amount) };
}

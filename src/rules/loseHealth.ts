import type { Tribe } from "./Tribe";

export function loseHealth(tribe: Tribe, amount: number): Tribe {
  return { ...tribe, health: Math.max(0, tribe.health - amount) };
}

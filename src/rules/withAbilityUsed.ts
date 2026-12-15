import type { Tribe } from "./Tribe";

export function withAbilityUsed(tribe: Tribe, tech: string): Tribe {
  return { ...tribe, abilitiesUsed: [...tribe.abilitiesUsed, tech] };
}

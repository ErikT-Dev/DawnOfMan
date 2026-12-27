import { EXPERIENCE_LIMIT } from "../shared/EXPERIENCE_LIMIT";
import type { Tribe } from "./Tribe";

export function gainExperience(tribe: Tribe, amount: number): Tribe {
  return { ...tribe, experience: Math.min(EXPERIENCE_LIMIT, tribe.experience + amount) };
}

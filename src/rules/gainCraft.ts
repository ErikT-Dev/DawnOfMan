import { CRAFT_PER_EXPERIENCE } from "./CRAFT_PER_EXPERIENCE";
import { gainExperience } from "./gainExperience";
import type { Tribe } from "./Tribe";

export function gainCraft(tribe: Tribe, amount: number): Tribe {
  const craft = tribe.craft + amount;
  return gainExperience(
    { ...tribe, craft: craft % CRAFT_PER_EXPERIENCE },
    Math.floor(craft / CRAFT_PER_EXPERIENCE),
  );
}

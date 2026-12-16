import { CRAFT_PER_VILLAGE } from "./CRAFT_PER_VILLAGE";
import { gainCraft } from "./gainCraft";
import { LEVELS_WITH_VILLAGE_EFFECTS } from "./LEVELS_WITH_VILLAGE_EFFECTS";
import type { Tribe } from "./Tribe";

export function gainVillageCraft(tribe: Tribe): Tribe {
  const villages = tribe.settlements.filter((settlement) =>
    LEVELS_WITH_VILLAGE_EFFECTS.includes(settlement.level),
  ).length;
  return villages === 0 ? tribe : gainCraft(tribe, villages * CRAFT_PER_VILLAGE);
}

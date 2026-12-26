import { INFLUENCE_TO_CRAFT_COST } from "./INFLUENCE_TO_CRAFT_COST";
import type { Tribe } from "./Tribe";

export function canTurnInfluenceIntoCraft({ influence }: Pick<Tribe, "influence">): boolean {
  return influence >= INFLUENCE_TO_CRAFT_COST;
}

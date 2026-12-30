import { FOOD_PER_UNIT } from "../shared/FOOD_PER_UNIT";
import type { ForageType } from "../shared/ForageType";
import type { TribeView } from "../shared/TribeView";
import { hasOnlyLastUnit } from "./hasOnlyLastUnit";
import { mustFeedFirst } from "./mustFeedFirst";
import { PRODUCTION_FORAGE_NEEDS } from "./PRODUCTION_FORAGE_NEEDS";

const PRODUCTION_KEPT = 2;
const BIRTH_FORAGE_FOOD = 6;
const PARENTS = 2;
const HUMANS_WANTED = 3;
const HEALTH_LOW = 4;
const HEALTH_LOW_WITH_LAST_UNIT = 1;

function productionStep(tribe: TribeView): ForageType {
  const { Skill, Morale, Opportunity, Culture } = tribe.resources;
  if (Skill >= PRODUCTION_FORAGE_NEEDS && Morale >= PRODUCTION_FORAGE_NEEDS) {
    return "Production";
  }
  if (Skill < PRODUCTION_FORAGE_NEEDS) {
    return Opportunity >= 1 ? "Skill" : "Opportunity";
  }
  return Culture >= 1 ? "Morale" : "Culture";
}

function wantsBirth(tribe: TribeView): boolean {
  const humans = tribe.units.filter((unit) => unit.kind === "Human").length;
  return (
    humans >= PARENTS &&
    humans < HUMANS_WANTED &&
    tribe.resources.Birth < tribe.units.length &&
    tribe.food >= BIRTH_FORAGE_FOOD + tribe.units.length * FOOD_PER_UNIT
  );
}

export function neededForage(tribe: TribeView): ForageType {
  if (mustFeedFirst(tribe)) {
    return "Food";
  }
  if (tribe.health <= (hasOnlyLastUnit(tribe) ? HEALTH_LOW_WITH_LAST_UNIT : HEALTH_LOW)) {
    return "Health";
  }
  if (tribe.resources.Production < PRODUCTION_KEPT && tribe.cards.length > 0) {
    return productionStep(tribe);
  }
  return wantsBirth(tribe) ? "Birth" : "Food";
}

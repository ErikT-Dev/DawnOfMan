import { CLEAR_MARKS_COST } from "../shared/CLEAR_MARKS_COST";
import type { ExperienceBox } from "../shared/ExperienceBox";
import type { GameIntent } from "../shared/GameIntent";
import { RESOURCES } from "../shared/RESOURCES";
import type { TribeView } from "../shared/TribeView";

const PRODUCTION_BOX: ExperienceBox = 3;
const MORALE_BOX: ExperienceBox = 1;

function hasRoom(tribe: TribeView): boolean {
  const held = RESOURCES.reduce((total, resource) => total + tribe.resources[resource], 0);
  return held < tribe.resourceLimit;
}

function canSpend(tribe: TribeView, box: ExperienceBox): boolean {
  return tribe.experience >= box && !tribe.markedBoxes.includes(box) && hasRoom(tribe);
}

export function experienceIntent(tribe: TribeView): GameIntent | undefined {
  if (canSpend(tribe, PRODUCTION_BOX)) {
    return { type: "spend_experience", box: PRODUCTION_BOX };
  }
  if (tribe.markedBoxes.includes(PRODUCTION_BOX) && tribe.experience >= CLEAR_MARKS_COST) {
    return { type: "clear_marks" };
  }
  return canSpend(tribe, MORALE_BOX) && tribe.experience > PRODUCTION_BOX
    ? { type: "spend_experience", box: MORALE_BOX }
    : undefined;
}

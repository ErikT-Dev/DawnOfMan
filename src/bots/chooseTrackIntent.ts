import { CLEAR_MARKS_COST } from "../shared/CLEAR_MARKS_COST";
import { EXPERIENCE_BOXES } from "../shared/EXPERIENCE_BOXES";
import type { GameIntent } from "../shared/GameIntent";
import { RESOURCES } from "../shared/RESOURCES";
import type { TribeView } from "../shared/TribeView";
import { pickOne } from "./pickOne";

function isPoolFull(tribe: TribeView): boolean {
  const held = RESOURCES.reduce((total, resource) => total + tribe.resources[resource], 0);
  return held >= tribe.resourceLimit;
}

function boxIntents(tribe: TribeView, random: () => number): ReadonlyArray<GameIntent> {
  const makeRoom = isPoolFull(tribe)
    ? pickOne(
        RESOURCES.filter((resource) => tribe.resources[resource] > 0),
        random,
      )
    : undefined;
  return EXPERIENCE_BOXES.filter(
    (box) => box <= tribe.experience && !tribe.markedBoxes.includes(box),
  ).map((box) =>
    makeRoom === undefined
      ? { type: "spend_experience", box }
      : { type: "spend_experience", box, makeRoom },
  );
}

export function chooseTrackIntent(
  tribe: TribeView | undefined,
  random: () => number,
): GameIntent | undefined {
  if (tribe === undefined) {
    return undefined;
  }
  const canClearMarks = tribe.markedBoxes.length > 0 && tribe.experience >= CLEAR_MARKS_COST;
  return pickOne(
    [
      ...(tribe.influence >= 1 ? [{ type: "influence_to_craft" } as const] : []),
      ...boxIntents(tribe, random),
      ...(canClearMarks ? [{ type: "clear_marks" } as const] : []),
    ],
    random,
  );
}

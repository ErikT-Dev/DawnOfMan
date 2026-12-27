import type { ExperienceBox } from "../shared/ExperienceBox";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Tribe } from "./Tribe";

export function findSpendingRejection(
  { markedBoxes, experience }: Pick<Tribe, "markedBoxes" | "experience">,
  box: ExperienceBox,
): ReasonCode | undefined {
  if (markedBoxes.includes(box)) {
    return "box_marked";
  }
  return experience < box ? "cannot_pay" : undefined;
}

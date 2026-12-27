import { CLEAR_MARKS_COST } from "../shared/CLEAR_MARKS_COST";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Tribe } from "./Tribe";

export function findClearingRejection({
  markedBoxes,
  experience,
}: Pick<Tribe, "markedBoxes" | "experience">): ReasonCode | undefined {
  if (markedBoxes.length === 0) {
    return "box_marked";
  }
  return experience < CLEAR_MARKS_COST ? "cannot_pay" : undefined;
}

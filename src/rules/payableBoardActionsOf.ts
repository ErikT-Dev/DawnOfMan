import { EXPERIENCE_BOXES } from "../shared/EXPERIENCE_BOXES";
import type { PayableBoardActions } from "../shared/PayableBoardActions";
import { canTurnInfluenceIntoCraft } from "./canTurnInfluenceIntoCraft";
import { findClearingRejection } from "./findClearingRejection";
import { findSpendingRejection } from "./findSpendingRejection";
import type { Tribe } from "./Tribe";

export function payableBoardActionsOf(tribe: Tribe): PayableBoardActions {
  return {
    boxes: EXPERIENCE_BOXES.filter((box) => findSpendingRejection(tribe, box) === undefined),
    clearMarks: findClearingRejection(tribe) === undefined,
    influenceToCraft: canTurnInfluenceIntoCraft(tribe),
  };
}

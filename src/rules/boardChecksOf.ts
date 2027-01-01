import type { ActionCheck } from "../shared/ActionCheck";
import type { ActionChecks } from "../shared/ActionChecks";
import { CLEAR_MARKS_COST } from "../shared/CLEAR_MARKS_COST";
import { EXPERIENCE_BOXES } from "../shared/EXPERIENCE_BOXES";
import type { ReasonCode } from "../shared/ReasonCode";
import { checkOfAttempt } from "./checkOfAttempt";
import { findClearingRejection } from "./findClearingRejection";
import { findSpendingRejection } from "./findSpendingRejection";
import { findTurnRejection } from "./findTurnRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import type { GameState } from "./GameState";
import { INFLUENCE_TO_CRAFT_COST } from "./INFLUENCE_TO_CRAFT_COST";
import type { Tribe } from "./Tribe";
import { turnInfluenceIntoCraft } from "./turnInfluenceIntoCraft";

function checkOfExperience(rejection: ReasonCode | undefined, experience: number): ActionCheck {
  return rejection === "cannot_pay"
    ? { kind: "unpaid", needs: { Experience: experience } }
    : (firstRefusalOf([rejection]) ?? { kind: "possible" });
}

function clearMarksCheckOf(tribe: Tribe): ActionCheck {
  return tribe.markedBoxes.length === 0
    ? { kind: "refused", reason: "no_target" }
    : checkOfExperience(findClearingRejection(tribe), CLEAR_MARKS_COST);
}

export function boardChecksOf(
  state: GameState,
  tribe: Tribe,
): Pick<ActionChecks, "influenceToCraft" | "experienceBoxes" | "clearMarks"> {
  const by = tribe.seat;
  const turnRefusal = firstRefusalOf([findTurnRejection(state, by)]);
  return {
    influenceToCraft:
      turnRefusal ??
      checkOfAttempt(tribe, {
        result: turnInfluenceIntoCraft(state, { type: "influence_to_craft", by }),
        price: { Influence: -INFLUENCE_TO_CRAFT_COST },
      }),
    experienceBoxes: EXPERIENCE_BOXES.map((box) => ({
      box,
      check: turnRefusal ?? checkOfExperience(findSpendingRejection(tribe, box), box),
    })),
    clearMarks: turnRefusal ?? clearMarksCheckOf(tribe),
  };
}

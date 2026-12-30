import type { ActionCheck } from "../shared/ActionCheck";
import { checkOfAttempts } from "./checkOfAttempts";
import { findTurnRejection } from "./findTurnRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import type { GameState } from "./GameState";
import { MASTER_COST } from "./MASTER_COST";
import { masterTarget } from "./masterTarget";
import { masterTargetsOf } from "./masterTargetsOf";
import type { Tribe } from "./Tribe";

export function masterCheckOf(state: GameState, tribe: Tribe): ActionCheck {
  const by = tribe.seat;
  return (
    firstRefusalOf([findTurnRejection(state, by)]) ??
    checkOfAttempts(
      tribe,
      masterTargetsOf(tribe).map((target) => ({
        result: masterTarget(state, { type: "master", by, receivedAt: 0, target }),
        price: { Action: -MASTER_COST.action, Production: -MASTER_COST.production },
      })),
    )
  );
}

import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { continueScouting } from "./continueScouting";
import type { GameState } from "./GameState";
import type { ScoutingAction } from "./ScoutingAction";
import { startScouting } from "./startScouting";

export function applyScoutingAction(
  state: GameState,
  action: ScoutingAction,
): Result<GameState, ReasonCode> {
  const { scouting } = state;
  if (action.type === "start_scouting") {
    return scouting === null
      ? startScouting(state, action)
      : { ok: false, error: "choice_waiting" };
  }
  return scouting === null
    ? { ok: false, error: "nothing_to_choose" }
    : continueScouting(state, scouting, action);
}

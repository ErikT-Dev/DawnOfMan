import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { findActingUnit } from "./findActingUnit";
import { findUncoverRejection } from "./findUncoverRejection";
import type { GameState } from "./GameState";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import { payHexCost } from "./payHexCost";
import { SCOUT_COST } from "../shared/SCOUT_COST";
import type { ScoutingAction } from "./ScoutingAction";
import { tribeAfterScoutingPaid } from "./tribeAfterScoutingPaid";
import { withHexesFaceUp } from "./withHexesFaceUp";

export function startScouting(
  state: GameState,
  { by, unit: scoutAt, at }: Extract<ScoutingAction, { readonly type: "start_scouting" }>,
): Result<GameState, ReasonCode> {
  const acting = findActingUnit(state, by, scoutAt);
  if (!acting.ok) {
    return acting;
  }
  const { tribe, unit } = acting.value;
  const uncoverRejection = findUncoverRejection(state, scoutAt, at);
  if (uncoverRejection !== undefined) {
    return { ok: false, error: uncoverRejection };
  }
  if (unit.movesUsed >= MOVES_PER_TURN[unit.kind]) {
    return { ok: false, error: "no_move_left" };
  }
  const paid = payHexCost(tribe, SCOUT_COST);
  if (!paid.ok) {
    return paid;
  }
  return {
    ok: true,
    value: {
      ...withHexesFaceUp(state, [at]),
      tribes: state.tribes.map((candidate) =>
        candidate === tribe ? tribeAfterScoutingPaid(paid.value, scoutAt) : candidate,
      ),
      scouting: { unit: scoutAt, opened: [at] },
    },
  };
}

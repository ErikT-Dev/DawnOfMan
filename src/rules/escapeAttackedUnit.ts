import type { AttackAwaitingEscape } from "./AttackAwaitingEscape";
import { escapeLineAway } from "./escapeLineAway";
import { escapeTechsOf } from "./escapeTechsOf";
import { escapeUnitTo } from "./escapeUnitTo";
import { finishAttack } from "./finishAttack";
import { freeEscapePaths } from "./freeEscapePaths";
import type { GameState } from "./GameState";
import { isEscapePathFree } from "./isEscapePathFree";
import { loseUnitThatCannotEscape } from "./loseUnitThatCannotEscape";

export function escapeAttackedUnit(state: GameState, awaiting: AttackAwaitingEscape): GameState {
  const { from: attackerAt, to: at } = awaiting.attack;
  const seat = awaiting.attackedSeat;
  const tribe = state.tribes.find((candidate) => candidate.seat === seat);
  if (tribe === undefined) {
    throw new Error(`seat ${String(seat)} has no tribe`);
  }
  const lineAway = escapeLineAway(attackerAt, at);
  const { canChooseDirection, hasExtraHex } = escapeTechsOf(tribe);
  if (!canChooseDirection && !hasExtraHex && isEscapePathFree(state, tribe, at, lineAway)) {
    return finishAttack(escapeUnitTo(state, seat, at, lineAway[1]), awaiting);
  }
  const paths = freeEscapePaths(state, tribe, at, attackerAt);
  if (paths.length === 0) {
    return finishAttack(loseUnitThatCannotEscape(state, seat, at), awaiting);
  }
  return {
    ...state,
    waitingChoice: { kind: "escape", by: seat, at, paths },
    attackAwaitingEscape: awaiting,
  };
}

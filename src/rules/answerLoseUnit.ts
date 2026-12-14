import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import { continueEndOfTurn } from "./continueEndOfTurn";
import type { GameState } from "./GameState";
import type { LoseUnitAction } from "./LoseUnitAction";
import type { Tribe } from "./Tribe";

function withoutUnitAt(tribe: Tribe, action: LoseUnitAction): Result<Tribe, ReasonCode> {
  const lost = tribe.units.find((unit) => unit.at === action.at);
  if (lost === undefined) {
    return { ok: false, error: "no_such_unit" };
  }
  return { ok: true, value: { ...tribe, units: tribe.units.filter((unit) => unit !== lost) } };
}

export function answerLoseUnit(
  state: GameState,
  action: LoseUnitAction,
): Result<GameState, ReasonCode> {
  const answered = changeTribe(state, action.by, (tribe) => withoutUnitAt(tribe, action));
  if (!answered.ok) {
    return answered;
  }
  const chosen = { ...answered.value, waitingChoice: null };
  return {
    ok: true,
    value:
      state.endOfTurnStepsLeft === null ? chosen : continueEndOfTurn(chosen, state.endOfTurnStepsLeft),
  };
}

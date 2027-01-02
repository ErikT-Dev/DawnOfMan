import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { Seat } from "../shared/Seat";
import { findUndoRejection } from "./findUndoRejection";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";
import { updateTribe } from "./updateTribe";

function tribeTakenBack(before: Tribe, now: Tribe): Tribe {
  const ids = [...before.units, ...before.settlements].map(({ id }) => id);
  return {
    ...before,
    pieceOrder: now.pieceOrder.filter((id) => ids.includes(id)),
    timeBankMs: now.timeBankMs,
  };
}

export function undoLastAction(state: GameState, seat: Seat): Result<GameState, ReasonCode> {
  const rejection = findUndoRejection(state, seat);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const { steps, takenBackCount } = state.undoRecord;
  const restored = steps.slice(-1).reduce<GameState>(
    (current, step) => ({
      ...updateTribe(current, seat, (tribe) => tribeTakenBack(step.tribe, tribe)),
      hexes: current.hexes.map((hex) => step.hexes.find(({ at }) => at === hex.at) ?? hex),
    }),
    state,
  );
  return {
    ok: true,
    value: {
      ...restored,
      undoRecord: {
        ...state.undoRecord,
        steps: steps.slice(0, -1),
        takenBackCount: takenBackCount + 1,
      },
    },
  };
}

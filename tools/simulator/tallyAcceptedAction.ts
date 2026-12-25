import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { HexKey } from "../../src/shared/HexKey.ts";
import type { ActionTally } from "./ActionTally.ts";

type StepStates = {
  readonly before: GameState;
  readonly after: GameState;
};

function hasAttackedUnitEscaped({ before, after }: StepStates, at: HexKey): boolean {
  const attacked = before.tribes.find((tribe) => tribe.units.some((unit) => unit.at === at));
  const unitsAfter = after.tribes.find((tribe) => tribe.seat === attacked?.seat)?.units.length;
  return unitsAfter !== undefined && unitsAfter === attacked?.units.length;
}

export function tallyAcceptedAction(
  tally: ActionTally,
  action: GameAction,
  states: StepStates,
): ActionTally {
  if (action.type === "trade") {
    return { ...tally, trades: tally.trades + 1 };
  }
  if (action.type === "build") {
    return { ...tally, settlementsBuilt: tally.settlementsBuilt + 1 };
  }
  if (action.type === "adopt_tradition") {
    return { ...tally, traditionsAdopted: tally.traditionsAdopted + 1 };
  }
  if (action.type === "leave_match") {
    const leftWhileClosed = states.before.closedAt === null ? 0 : action.seats.length;
    return {
      ...tally,
      playersLeft: tally.playersLeft + action.seats.length,
      playersLeftWhileClosed: tally.playersLeftWhileClosed + leftWhileClosed,
    };
  }
  if (action.type === "close_match") {
    return { ...tally, matchesClosed: tally.matchesClosed + 1 };
  }
  if (action.type === "continue_match") {
    return { ...tally, matchesContinued: tally.matchesContinued + 1 };
  }
  if (action.type !== "attack") {
    return tally;
  }
  const escaped = hasAttackedUnitEscaped(states, action.to) ? 1 : 0;
  return { ...tally, attacks: tally.attacks + 1, escapes: tally.escapes + escaped };
}

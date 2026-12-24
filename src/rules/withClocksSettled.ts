import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";
import { hasOwnClock } from "./hasOwnClock";
import { stopTurnClock } from "./stopTurnClock";
import { withChoiceTimeCharged } from "./withChoiceTimeCharged";

function hasTurnPassed(before: GameState, after: GameState): boolean {
  return after.winners === null && (after.turn !== before.turn || after.round !== before.round);
}

function withAnsweredChoiceCharged(before: GameState, after: GameState, at: number): GameState {
  const choice = before.waitingChoice;
  return hasOwnClock(choice) && after.waitingChoice !== choice
    ? withChoiceTimeCharged(after, { clock: before, by: choice.by, at })
    : after;
}

function withChoiceClockSettled(before: GameState, after: GameState, at: number): GameState {
  return after.waitingChoice === before.waitingChoice
    ? after
    : {
        ...after,
        choiceClockStartedAt: hasOwnClock(after.waitingChoice) ? at : null,
        choiceClockUsedMs: 0,
      };
}

function isTurnClockToResume(state: GameState): boolean {
  return (
    state.turnClock.runningSince === null &&
    state.endOfTurnStepsLeft === null &&
    state.winners === null
  );
}

function withTurnClockSettled(before: GameState, after: GameState, at: number): GameState {
  const handedOn = hasTurnPassed(before, after)
    ? { ...after, turnClock: { usedMs: 0, runningSince: at }, turnFreeAgainMs: 0 }
    : after;
  if (hasOwnClock(handedOn.waitingChoice)) {
    return stopTurnClock(handedOn, at);
  }
  return isTurnClockToResume(handedOn)
    ? { ...handedOn, turnClock: { ...handedOn.turnClock, runningSince: at } }
    : handedOn;
}

function runningClockSeatsOf(state: GameState): ReadonlyArray<Seat> {
  const choice = state.waitingChoice;
  return [
    ...(state.turnClock.runningSince === null ? [] : [state.turn]),
    ...(hasOwnClock(choice) ? [choice.by] : []),
  ];
}

export function withClocksSettled(before: GameState, after: GameState, at: number): GameState {
  const charged = withAnsweredChoiceCharged(before, after, at);
  const settled = withTurnClockSettled(before, withChoiceClockSettled(before, charged, at), at);
  const running = runningClockSeatsOf(settled);
  return {
    ...settled,
    timedOutSeats: settled.timedOutSeats.filter((seat) => !running.includes(seat)),
  };
}

import type { Seat } from "../shared/Seat";
import { CHOICE_FREE_TIME_MS } from "./CHOICE_FREE_TIME_MS";
import type { GameState } from "./GameState";
import { hasOwnClock } from "./hasOwnClock";
import { scaledMs } from "./scaledMs";
import { stopTurnClock } from "./stopTurnClock";
import { updateTribe } from "./updateTribe";

function hasTurnPassed(before: GameState, after: GameState): boolean {
  return after.winners === null && (after.turn !== before.turn || after.round !== before.round);
}

function withChoiceTimeCharged(before: GameState, after: GameState, at: number): GameState {
  const choice = before.waitingChoice;
  const startedAt = before.choiceClockStartedAt;
  if (!hasOwnClock(choice) || startedAt === null || after.waitingChoice === choice) {
    return after;
  }
  const bankUsedMs = Math.max(0, at - startedAt - scaledMs(before, CHOICE_FREE_TIME_MS));
  return updateTribe(after, choice.by, (tribe) => ({
    ...tribe,
    timeBankMs: Math.max(0, tribe.timeBankMs - bankUsedMs),
  }));
}

function choiceClockStartOf(before: GameState, after: GameState, at: number): number | null {
  if (!hasOwnClock(after.waitingChoice)) {
    return null;
  }
  return after.waitingChoice === before.waitingChoice ? after.choiceClockStartedAt : at;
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
    ? { ...after, turnClock: { usedMs: 0, runningSince: at } }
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
  const charged = withChoiceTimeCharged(before, after, at);
  const settled = withTurnClockSettled(before, {
    ...charged,
    choiceClockStartedAt: choiceClockStartOf(before, charged, at),
  }, at);
  const running = runningClockSeatsOf(settled);
  return {
    ...settled,
    timedOutSeats: settled.timedOutSeats.filter((seat) => !running.includes(seat)),
  };
}

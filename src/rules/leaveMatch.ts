import type { Seat } from "../shared/Seat";
import { checkTimeOutsMade } from "./checkTimeOutsMade";
import type { GameState } from "./GameState";
import { hasTribeLeft } from "./hasTribeLeft";
import type { LeaveMatchAction } from "./LeaveMatchAction";
import { passTurn } from "./passTurn";
import { seatTribeOf } from "./seatTribeOf";
import { stopTurnClock } from "./stopTurnClock";
import { withChoicesOfLeaversSettled } from "./withChoicesOfLeaversSettled";
import { withClocksSettled } from "./withClocksSettled";
import { withDeparturesNoted } from "./withDeparturesNoted";
import { withTribesCleared } from "./withTribesCleared";

function checkSeatsCanLeave(state: GameState, seats: ReadonlyArray<Seat>): void {
  if (seats.length === 0 || seats.some((seat) => hasTribeLeft(seatTribeOf(state, seat)))) {
    throw new Error(`seats ${JSON.stringify(seats)} are not all still in the match`);
  }
}

function withTurnOrMatchEnded(state: GameState): GameState {
  const stillIn = state.tribes.filter((tribe) => !hasTribeLeft(tribe)).map(({ seat }) => seat);
  if (stillIn.length <= 1) {
    return { ...state, winners: stillIn };
  }
  return stillIn.includes(state.turn) ? state : passTurn({ ...state, scouting: null, endOfTurnStepsLeft: null });
}

function withNothingWaiting(state: GameState): GameState {
  return {
    ...state,
    waitingChoice: null,
    queuedChoices: [],
    attackAwaitingEscape: null,
    scouting: null,
    endOfTurnStepsLeft: null,
    choiceClockStartedAt: null,
    choiceClockUsedMs: 0,
    closedAt: null,
  };
}

function withClocksStanding(state: GameState): GameState {
  return {
    ...state,
    turnClock: { ...state.turnClock, runningSince: null },
    choiceClockStartedAt: null,
  };
}

export function leaveMatch(
  state: GameState,
  { seats, receivedAt: at }: LeaveMatchAction,
): GameState {
  checkTimeOutsMade(state, at, "be left");
  checkSeatsCanLeave(state, seats);
  const settled = withChoicesOfLeaversSettled(withDeparturesNoted(state, seats, at), seats);
  const left = withTurnOrMatchEnded(withTribesCleared(settled, seats));
  if (left.winners !== null) {
    return withNothingWaiting(stopTurnClock(left, at));
  }
  const clocked = withClocksSettled(state, left, at);
  return state.closedAt === null ? clocked : withClocksStanding(clocked);
}

import type { GameState } from "./GameState";

function hasTurnPassed(before: GameState, after: GameState): boolean {
  return after.winners === null && (after.turn !== before.turn || after.round !== before.round);
}

export function withClockHandedOn(before: GameState, after: GameState, at: number): GameState {
  const isNewTurn = hasTurnPassed(before, after);
  const newChoice = after.waitingChoice === before.waitingChoice ? null : after.waitingChoice;
  const timedOutSeats = after.timedOutSeats.filter(
    (seat) => !(isNewTurn && seat === after.turn) && seat !== newChoice?.by,
  );
  return {
    ...after,
    timedOutSeats,
    turnClock: isNewTurn ? { usedMs: 0, runningSince: at } : after.turnClock,
  };
}

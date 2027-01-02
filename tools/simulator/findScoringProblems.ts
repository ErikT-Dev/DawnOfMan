import { hasTribeLeft } from "../../src/rules/hasTribeLeft.ts";
import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

function droppedPoints(before: GameState, after: GameState): ReadonlyArray<InvariantFinding> {
  return after.tribes.flatMap((tribe) => {
    const earlier = before.tribes.find((candidate) => candidate.seat === tribe.seat);
    return earlier === undefined || tribe.victoryPoints >= earlier.victoryPoints
      ? []
      : [
          {
            id: "scored-points-never-drop",
            problem: `seat ${String(tribe.seat)}'s victory points dropped from ${String(earlier.victoryPoints)} to ${String(tribe.victoryPoints)}`,
          },
        ];
  });
}

function isLastDeckEmptyIn(state: GameState): boolean {
  const lastAge = state.decks.length - 1;
  return state.deckInPlay === lastAge && (state.decks[lastAge] ?? []).length === 0;
}

function endProblem(before: GameState, after: GameState): string | undefined {
  if (before.winners !== null) {
    return after.winners === null ? "a match that was over started again" : undefined;
  }
  const lastSeat = before.tribes.filter((tribe) => !hasTribeLeft(tribe)).at(-1)?.seat;
  if (after.tribes.filter((tribe) => !hasTribeLeft(tribe)).length <= 1) {
    return after.winners === null ? "the match goes on with fewer than 2 players" : undefined;
  }
  const hasRoundEnded = after.winners !== null || after.round > before.round;
  const shouldEnd = hasRoundEnded && before.turn === lastSeat && isLastDeckEmptyIn(before);
  if (after.winners !== null && !shouldEnd) {
    return `the match ended in round ${String(after.round)} without an empty age 6 deck at the end of the round`;
  }
  return after.winners === null && shouldEnd
    ? `round ${String(before.round)} ended with the age 6 deck empty, and the match goes on`
    : undefined;
}

export function findScoringProblems(
  before: GameState,
  after: GameState,
  accepted: GameAction["type"] | null,
): ReadonlyArray<InvariantFinding> {
  const problem = endProblem(before, after);
  return [
    ...(accepted === "undo" ? [] : droppedPoints(before, after)),
    ...(problem === undefined ? [] : [{ id: "game-ends-with-the-age-6-deck", problem }]),
  ];
}

import type { GameState } from "../../src/rules/GameState.ts";
import { SETTLEMENT_LEVELS } from "../../src/shared/SETTLEMENT_LEVELS.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

function doubledPieces(state: GameState): ReadonlyArray<InvariantFinding> {
  return state.tribes.flatMap((tribe) =>
    SETTLEMENT_LEVELS.filter(
      (level) => tribe.settlements.filter((settlement) => settlement.level === level).length > 1,
    ).map((level) => ({
      id: "one-piece-per-level",
      problem: `seat ${String(tribe.seat)} has more than one ${level}`,
    })),
  );
}

function misplacedSettlements(state: GameState): ReadonlyArray<InvariantFinding> {
  const places = state.tribes.flatMap((tribe) =>
    tribe.settlements.map((settlement) => ({ seat: tribe.seat, ...settlement })),
  );
  return places.flatMap(({ seat, level, at }, index) => {
    const hex = state.hexes.find((candidate) => candidate.at === at);
    const where = `seat ${String(seat)}'s ${level} on ${at}`;
    const problems = [
      ...(hex?.forage === "Food" ? [] : [`${where} is not on a food hex`]),
      ...(hex?.exhaustedBy === null ? [] : [`${where} is on an exhausted hex`]),
      ...(places.findIndex((place) => place.at === at) === index
        ? []
        : [`${where} shares its hex with another settlement`]),
    ];
    return problems.map((problem) => ({ id: "settlements-on-food-hexes", problem }));
  });
}

export function findSettlementProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  return [...doubledPieces(state), ...misplacedSettlements(state)];
}

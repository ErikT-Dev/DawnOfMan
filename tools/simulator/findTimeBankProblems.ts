import type { GameState } from "../../src/rules/GameState.ts";
import { TIME_BANK_START_MS } from "../../src/rules/TIME_BANK_START_MS.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

export function findTimeBankProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  return state.tribes
    .filter(({ timeBankMs }) => timeBankMs < 0 || timeBankMs > TIME_BANK_START_MS)
    .map(({ seat, timeBankMs }) => ({
      id: "time-bank-within-bounds",
      problem: `seat ${String(seat)}'s time bank holds ${String(timeBankMs)} ms`,
    }));
}

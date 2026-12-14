import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { HexKey } from "../../src/shared/HexKey.ts";
import type { CombatTally } from "./CombatTally.ts";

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
  tally: CombatTally,
  action: GameAction,
  states: StepStates,
): CombatTally {
  if (action.type === "trade") {
    return { ...tally, trades: tally.trades + 1 };
  }
  if (action.type !== "attack") {
    return tally;
  }
  const escaped = hasAttackedUnitEscaped(states, action.to) ? 1 : 0;
  return { ...tally, attacks: tally.attacks + 1, escapes: tally.escapes + escaped };
}

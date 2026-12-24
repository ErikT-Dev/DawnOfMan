import type { Seat } from "../shared/Seat";
import type { WaitingChoice } from "../shared/WaitingChoice";
import type { GameState } from "./GameState";

export function unitLossOf(state: GameState, seat: Seat, isDue: boolean): WaitingChoice | null {
  const tribe = state.tribes.find((candidate) => candidate.seat === seat);
  const hasUnitToLose = tribe !== undefined && tribe.units.length > 1;
  return isDue && hasUnitToLose ? { kind: "lose_unit", by: seat } : null;
}

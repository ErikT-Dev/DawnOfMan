import type { Tribe } from "./Tribe";
import type { TurnMove } from "./TurnMove";

export function withTurnMove(tribe: Tribe, move: TurnMove): Tribe {
  return { ...tribe, turnMoves: [...tribe.turnMoves, move] };
}

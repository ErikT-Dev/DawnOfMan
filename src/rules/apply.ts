import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { endTurn } from "./endTurn";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import { moveUnit } from "./moveUnit";
import { scoutHexes } from "./scoutHexes";

export function apply(state: GameState, action: GameAction): Result<GameState, ReasonCode> {
  if (action.by !== state.turn) {
    return { ok: false, error: "not_your_turn" };
  }
  switch (action.type) {
    case "move":
      return moveUnit(state, action);
    case "scout":
      return scoutHexes(state, action);
    case "end_turn":
      return { ok: true, value: endTurn(state) };
  }
}

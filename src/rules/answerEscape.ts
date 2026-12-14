import type { EscapeChoice } from "../shared/EscapeChoice";
import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { EscapeAction } from "./EscapeAction";
import { escapeUnitTo } from "./escapeUnitTo";
import { finishAttack } from "./finishAttack";
import type { GameState } from "./GameState";

function isSamePath(first: ReadonlyArray<HexKey>, second: ReadonlyArray<HexKey>): boolean {
  return first.length === second.length && first.every((at, index) => at === second[index]);
}

export function answerEscape(
  state: GameState,
  choice: EscapeChoice,
  action: EscapeAction,
): Result<GameState, ReasonCode> {
  const awaiting = state.attackAwaitingEscape;
  if (awaiting === null) {
    throw new Error("an escape choice waits without its attack");
  }
  const escapedTo = choice.paths.find((path) => isSamePath(path, action.path))?.at(-1);
  if (escapedTo === undefined) {
    return { ok: false, error: "invalid_choice" };
  }
  return {
    ok: true,
    value: finishAttack(escapeUnitTo(state, action.by, choice.at, escapedTo), awaiting),
  };
}

import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { AttackAction } from "./AttackAction";
import type { GameState } from "./GameState";
import { prepareAttack } from "./prepareAttack";
import { resolveAttack } from "./resolveAttack";

export function attackUnit(state: GameState, attack: AttackAction): Result<GameState, ReasonCode> {
  const prepared = prepareAttack(state, attack);
  return prepared.ok
    ? resolveAttack(state, attack, prepared.value.target, prepared.value.strengthGap)
    : prepared;
}

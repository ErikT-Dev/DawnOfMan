import type { EscapeChoice } from "../shared/EscapeChoice";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { answerEscape } from "./answerEscape";
import type { GameState } from "./GameState";
import { pickedAtRandom } from "./pickedAtRandom";
import type { Rng } from "./Rng";

export function randomEscape(
  state: GameState,
  choice: EscapeChoice,
  rng: Rng,
): Result<GameState, ReasonCode> {
  return answerEscape(state, choice, {
    type: "escape",
    by: choice.by,
    path: pickedAtRandom(choice.paths, rng),
  });
}

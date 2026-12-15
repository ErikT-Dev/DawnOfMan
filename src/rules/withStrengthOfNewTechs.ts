import type { GameState } from "./GameState";
import { techBonusOf } from "./techBonusOf";

export function withStrengthOfNewTechs(before: GameState, after: GameState): GameState {
  const tribes = after.tribes.map((tribe) => {
    const previous = before.tribes.find((candidate) => candidate.seat === tribe.seat);
    const rise =
      previous === undefined
        ? 0
        : techBonusOf(tribe, "strength") - techBonusOf(previous, "strength");
    return rise > 0 ? { ...tribe, strength: tribe.strength + rise } : tribe;
  });
  return { ...after, tribes };
}

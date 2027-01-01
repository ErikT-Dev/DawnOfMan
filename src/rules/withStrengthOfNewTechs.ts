import type { GameState } from "./GameState";
import { techBonusOf } from "./techBonusOf";

export function withStrengthOfNewTechs(before: GameState, after: GameState): GameState {
  const tribes = after.tribes.map((tribe) => {
    const previous = before.tribes.find((candidate) => candidate.seat === tribe.seat);
    const hasNewTechs =
      previous !== undefined &&
      (tribe.cards !== previous.cards || tribe.complete !== previous.complete);
    const rise = hasNewTechs
      ? techBonusOf(tribe, "strength") - techBonusOf(previous, "strength")
      : 0;
    return rise > 0 ? { ...tribe, strength: tribe.strength + rise } : tribe;
  });
  return { ...after, tribes };
}

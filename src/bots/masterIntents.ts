import type { GameIntent } from "../shared/GameIntent";
import type { TribeView } from "../shared/TribeView";

export function masterIntents(tribe: TribeView): ReadonlyArray<GameIntent> {
  if (tribe.action < 1 || tribe.resources.Production < 1) {
    return [];
  }
  return tribe.masterTargets.map((target): GameIntent => ({ type: "master", target }));
}

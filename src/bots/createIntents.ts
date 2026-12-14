import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { freeNeighbours } from "./freeNeighbours";
import { stepsBetween } from "./stepsBetween";

export function createIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (tribe.action < 1 || tribe.resources.Birth < 1) {
    return [];
  }
  const humans = tribe.units.filter((unit) => unit.kind === "Human" && !unit.isNew);
  return humans.flatMap((first) =>
    humans
      .filter((second) => second !== first && stepsBetween(first.at, second.at) === 1)
      .flatMap((second) =>
        freeNeighbours(view, tribe, first.at).map((at): GameIntent => ({
          type: "create",
          parents: [first.at, second.at],
          at,
        })),
      ),
  );
}

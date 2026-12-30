import type { ForageType } from "../shared/ForageType";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { faceUpHexAt } from "./faceUpHexAt";
import { forageIntents } from "./forageIntents";
import { spareResources } from "./spareResources";

function isSurplus(tribe: TribeView, makeRoom: Resource | undefined): boolean {
  return makeRoom === undefined || spareResources(tribe)[makeRoom] > 0;
}

export function foragesOfType(
  view: PlayerView,
  tribe: TribeView,
  forage: ForageType,
): ReadonlyArray<GameIntent> {
  return forageIntents(view, tribe).filter(
    (intent) =>
      intent.type === "forage" &&
      isSurplus(tribe, intent.makeRoom) &&
      faceUpHexAt(view, intent.at)?.forage === forage,
  );
}

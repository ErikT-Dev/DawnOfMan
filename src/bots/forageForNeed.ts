import type { ForageType } from "../shared/ForageType";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { faceUpHexAt } from "./faceUpHexAt";
import { forageIntents } from "./forageIntents";
import { movesTowardForage } from "./movesTowardForage";
import { movesTowardUnexplored } from "./movesTowardUnexplored";
import { pickOne } from "./pickOne";
import { scoutsForFood } from "./scoutsForFood";
import { spareResources } from "./spareResources";

function isSurplus(tribe: TribeView, makeRoom: Resource | undefined): boolean {
  return makeRoom === undefined || spareResources(tribe)[makeRoom] > 0;
}

function foragesOfType(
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

function foragesGivingFood(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  return forageIntents(view, tribe).filter(
    (intent) => intent.type === "forage" && (faceUpHexAt(view, intent.at)?.effect.Food ?? 0) > 0,
  );
}

export function forageForNeed(
  view: PlayerView,
  tribe: TribeView,
  need: ForageType,
  random: () => number,
): GameIntent | undefined {
  return (
    pickOne(foragesOfType(view, tribe, need), random) ??
    pickOne(movesTowardForage(view, tribe, need), random) ??
    pickOne(scoutsForFood(view, tribe), random) ??
    pickOne(tribe.food < tribe.foodLimit ? foragesGivingFood(view, tribe) : [], random) ??
    pickOne(need === "Food" ? movesTowardUnexplored(view, tribe) : [], random)
  );
}

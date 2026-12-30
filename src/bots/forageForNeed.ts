import type { ForageType } from "../shared/ForageType";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { faceUpHexAt } from "./faceUpHexAt";
import { forageIntents } from "./forageIntents";
import { foragesOfType } from "./foragesOfType";
import { movesTowardForage } from "./movesTowardForage";
import { movesTowardUnexplored } from "./movesTowardUnexplored";
import { pickOne } from "./pickOne";
import { scoutsForFood } from "./scoutsForFood";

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
  const exploring = movesTowardUnexplored(view, tribe);
  const feeding = tribe.food < tribe.foodLimit ? foragesGivingFood(view, tribe) : [];
  return (
    pickOne(foragesOfType(view, tribe, need), random) ??
    pickOne(movesTowardForage(view, tribe, need), random) ??
    pickOne(scoutsForFood(view, tribe), random) ??
    pickOne(need === "Food" ? feeding : exploring, random) ??
    pickOne(need === "Food" ? exploring : feeding, random)
  );
}

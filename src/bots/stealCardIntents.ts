import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { hasFreeHoldingPlace } from "./hasFreeHoldingPlace";

export function stealCardIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (!hasFreeHoldingPlace(tribe)) {
    return [];
  }
  return view.own.stealPrices
    .filter(({ influence }) => tribe.influence >= influence)
    .map(({ card }): GameIntent => ({ type: "steal_card", card }));
}

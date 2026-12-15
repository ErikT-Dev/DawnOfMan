import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { hasFreeHoldingPlace } from "./hasFreeHoldingPlace";

export function takeCardIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (tribe.influence < 1 || !hasFreeHoldingPlace(tribe)) {
    return [];
  }
  return view.cardRow.map((card): GameIntent => ({ type: "take_card", card }));
}

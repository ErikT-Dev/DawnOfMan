import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { hasFreeHoldingPlace } from "./hasFreeHoldingPlace";

const STEAL_INFLUENCE = 3;

export function stealCardIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (!hasFreeHoldingPlace(tribe)) {
    return [];
  }
  return view.tribes
    .filter(
      (other) =>
        other.seat !== tribe.seat && tribe.influence >= STEAL_INFLUENCE + other.unspentInfluence,
    )
    .flatMap((other) => other.cards.filter((held) => held.discovered.length === 0))
    .map((held): GameIntent => ({ type: "steal_card", card: held.card }));
}

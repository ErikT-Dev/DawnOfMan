import { cardTechsOf } from "../shared/cardTechsOf";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import type { DiscoverIntent } from "../shared/DiscoverIntent";
import { GATHERING_EFFECT } from "../shared/GATHERING_EFFECT";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { pickOne } from "./pickOne";

export function withDiscoverChoices(
  view: PlayerView,
  tribe: TribeView,
  intent: DiscoverIntent,
  random: () => number,
): DiscoverIntent {
  const techs = tribe.cards
    .flatMap(({ card }) => cardTechsOf(card))
    .filter(({ name }) => intent.techs.includes(name));
  const choices = Object.fromEntries(
    techs.flatMap(({ name, effect }) => {
      const options = effect === GATHERING_EFFECT ? view.gatheringOptions : choiceOptionsOf(effect);
      const chosen = pickOne(options, random);
      return chosen === undefined ? [] : [[name, chosen]];
    }),
  );
  return Object.keys(choices).length === 0 ? intent : { ...intent, choices };
}

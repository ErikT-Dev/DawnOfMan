import { cardTechsOf } from "../shared/cardTechsOf";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import type { DiscoverIntent } from "../shared/DiscoverIntent";
import { masteringsOf } from "../shared/masteringsOf";
import type { TribeView } from "../shared/TribeView";

export function fewestMasteringsChoices(tribe: TribeView, intent: DiscoverIntent): DiscoverIntent {
  const techs = tribe.cards
    .flatMap(({ card }) => cardTechsOf(card))
    .filter(({ name }) => intent.techs.includes(name));
  const better = Object.fromEntries(
    techs.flatMap((tech) => {
      const options = choiceOptionsOf(tech.effect);
      const easiest = options.find((option) => masteringsOf(tech, option) === 0);
      return easiest === undefined ? [] : [[tech.name, easiest]];
    }),
  );
  return Object.keys(better).length === 0
    ? intent
    : { ...intent, choices: { ...intent.choices, ...better } };
}

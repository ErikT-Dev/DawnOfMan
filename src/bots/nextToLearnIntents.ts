import type { DiscoverIntent } from "../shared/DiscoverIntent";
import type { HeldCard } from "../shared/HeldCard";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { TribeView } from "../shared/TribeView";
import { discoverIntents } from "./discoverIntents";
import { masteringsNeededFor } from "./masteringsNeededFor";

const MASTERINGS_OF_ANY_CARD = 10;

function stepsLeftOn({ card, discovered }: HeldCard): number {
  const left = cardTechsOf(card).length - discovered.length;
  return left * MASTERINGS_OF_ANY_CARD + masteringsNeededFor(card);
}

export function nextToLearnIntents(tribe: TribeView): ReadonlyArray<DiscoverIntent> {
  const intents = discoverIntents(tribe);
  const unfinished = tribe.cards.filter(
    ({ card, discovered }) => discovered.length < cardTechsOf(card).length,
  );
  const fewest = Math.min(...unfinished.map(stepsLeftOn));
  const names = unfinished
    .filter((held) => stepsLeftOn(held) === fewest)
    .flatMap(({ card }) => cardTechsOf(card).map(({ name }) => name));
  return intents.filter(({ techs }) => techs.every((tech) => names.includes(tech)));
}

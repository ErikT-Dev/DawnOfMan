import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { abilityIntents } from "./abilityIntents";
import { discoverIntents } from "./discoverIntents";
import { masterIntents } from "./masterIntents";
import { pickWeighted } from "./pickWeighted";
import { stealCardIntents } from "./stealCardIntents";
import { takeCardIntents } from "./takeCardIntents";
import { withDiscoverChoices } from "./withDiscoverChoices";

const CARD_SHARE = 0.4;

const WEIGHTS = {
  master: 30,
  discover: 30,
  take: 20,
  ability: 6,
  steal: 2,
} as const;

export function chooseCardIntent(
  view: PlayerView,
  tribe: TribeView,
  random: () => number,
): GameIntent | undefined {
  const groups = [
    { weight: WEIGHTS.master, choices: masterIntents(tribe) },
    { weight: WEIGHTS.discover, choices: discoverIntents(tribe) },
    { weight: WEIGHTS.take, choices: takeCardIntents(view, tribe) },
    { weight: WEIGHTS.ability, choices: abilityIntents(view, tribe) },
    { weight: WEIGHTS.steal, choices: stealCardIntents(view, tribe) },
  ];
  if (groups.every(({ choices }) => choices.length === 0) || random() >= CARD_SHARE) {
    return undefined;
  }
  const picked = pickWeighted(groups, random);
  return picked?.type === "discover" ? withDiscoverChoices(view, tribe, picked, random) : picked;
}

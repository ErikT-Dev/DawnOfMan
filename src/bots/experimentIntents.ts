import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { cardTechsOf } from "../shared/cardTechsOf";
import { foragesOfType } from "./foragesOfType";
import { movesTowardForage } from "./movesTowardForage";

const PRODUCTION_FOR_AN_IDEA = 3;

export function experimentIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  const { Idea, Production, Skill, Culture } = tribe.resources;
  const isLearningLeft = tribe.cards.some(
    ({ card, discovered }) => discovered.length < cardTechsOf(card).length,
  );
  const canExperiment = Production >= PRODUCTION_FOR_AN_IDEA && Skill >= 1 && Culture >= 1;
  if (Idea > 0 || !isLearningLeft || !canExperiment) {
    return [];
  }
  const forages = foragesOfType(view, tribe, "Experimenting");
  return forages.length > 0 ? forages : movesTowardForage(view, tribe, "Experimenting");
}

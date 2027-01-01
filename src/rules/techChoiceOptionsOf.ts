import type { CardTech } from "../shared/CardTech";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { GATHERING_EFFECT } from "../shared/GATHERING_EFFECT";

export function techChoiceOptionsOf(
  { effect }: Pick<CardTech, "effect">,
  gatheringOptions: ReadonlyArray<string>,
): ReadonlyArray<string> {
  return effect === GATHERING_EFFECT ? gatheringOptions : choiceOptionsOf(effect);
}

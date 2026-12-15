import { cardTechsOf } from "./cardTechsOf";
import { effectTextsOfTech } from "./effectTextsOfTech";
import { readTechEffect } from "./readTechEffect";
import { resolveBrackets } from "./resolveBrackets";
import type { TechEffect } from "./TechEffect";
import type { Tribe } from "./Tribe";

function readKnownEffect(text: string): ReadonlyArray<TechEffect> {
  const effects = readTechEffect(text);
  if (effects === undefined) {
    throw new Error(`the tech effect "${text}" is not read`);
  }
  return effects;
}

export function techEffectsOf(tribe: Pick<Tribe, "cards" | "complete">): ReadonlyArray<TechEffect> {
  const texts = [...tribe.cards, ...tribe.complete].flatMap((held) =>
    cardTechsOf(held.card).flatMap((tech) => effectTextsOfTech(tech, held)),
  );
  return resolveBrackets(texts).flatMap(readKnownEffect);
}

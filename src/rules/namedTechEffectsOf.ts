import type { NamedTechEffect } from "./NamedTechEffect";
import { readTechEffect } from "./readTechEffect";
import { resolveBrackets } from "./resolveBrackets";
import type { TechEffect } from "./TechEffect";
import { techTextsOf } from "./techTextsOf";
import type { Tribe } from "./Tribe";

function readKnownEffect(text: string): ReadonlyArray<TechEffect> {
  const effects = readTechEffect(text);
  if (effects === undefined) {
    throw new Error(`the tech effect "${text}" is not read`);
  }
  return effects;
}

export function namedTechEffectsOf(
  tribe: Pick<Tribe, "cards" | "complete">,
): ReadonlyArray<NamedTechEffect> {
  const texts = techTextsOf(tribe);
  const resolved = resolveBrackets(texts.map(({ text }) => text));
  return texts.flatMap(({ tech }, index) => {
    const text = resolved[index] ?? "";
    return readKnownEffect(text).map((effect) => ({ tech, text, effect }));
  });
}

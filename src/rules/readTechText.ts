import type { NamedTechEffect } from "./NamedTechEffect";
import { readTechEffect } from "./readTechEffect";
import { resolveBrackets } from "./resolveBrackets";
import type { TechReading } from "./TechReading";

function namedEffectsIn(tech: string, text: string): ReadonlyArray<NamedTechEffect> {
  const effects = readTechEffect(text);
  if (effects === undefined) {
    throw new Error(`the tech effect "${text}" is not read`);
  }
  return effects.map((effect) => ({ tech, text, effect }));
}

export function readTechText(tech: string, text: string): TechReading {
  const [first = text, later = text] = resolveBrackets([text, text]);
  return {
    tech,
    text,
    beforeBrackets: first === later ? undefined : first,
    firstEffects: namedEffectsIn(tech, first),
    laterEffects: namedEffectsIn(tech, later),
  };
}

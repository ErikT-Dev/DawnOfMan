import type { EffectRule } from "./EffectRule";
import type { TechEffect } from "./TechEffect";

export function readByRules(
  rules: ReadonlyArray<EffectRule>,
  text: string,
): ReadonlyArray<TechEffect> | undefined {
  for (const { pattern, read } of rules) {
    const match = new RegExp(`^${pattern}$`, "iu").exec(text);
    const effects = match === null ? undefined : read(match.slice(1).map((group: string | undefined) => group ?? ""));
    if (effects !== undefined) {
      return effects;
    }
  }
  return undefined;
}

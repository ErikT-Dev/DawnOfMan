import { ACTION_EFFECT_RULES } from "./ACTION_EFFECT_RULES";
import { BONUS_EFFECT_RULES } from "./BONUS_EFFECT_RULES";
import { COUNT_EFFECT_RULES } from "./COUNT_EFFECT_RULES";
import { FIXED_EFFECT_RULES } from "./FIXED_EFFECT_RULES";
import { PAST_EFFECT_RULES } from "./PAST_EFFECT_RULES";
import type { TechEffect } from "./TechEffect";

const MATCHED_RULES = [
  ...COUNT_EFFECT_RULES,
  ...ACTION_EFFECT_RULES,
  ...PAST_EFFECT_RULES,
  ...FIXED_EFFECT_RULES,
  ...BONUS_EFFECT_RULES,
].map(({ pattern, read }) => ({ matcher: new RegExp(`^${pattern}$`, "iu"), read }));

export function readByRules(text: string): ReadonlyArray<TechEffect> | undefined {
  for (const { matcher, read } of MATCHED_RULES) {
    const match = matcher.exec(text);
    const effects = match === null ? undefined : read(match.slice(1).map((group: string | undefined) => group ?? ""));
    if (effects !== undefined) {
      return effects;
    }
  }
  return undefined;
}

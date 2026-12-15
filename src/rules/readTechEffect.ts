import { ACTION_EFFECT_RULES } from "./ACTION_EFFECT_RULES";
import { BONUS_EFFECT_RULES } from "./BONUS_EFFECT_RULES";
import { COUNT_EFFECT_RULES } from "./COUNT_EFFECT_RULES";
import { FIXED_EFFECT_RULES } from "./FIXED_EFFECT_RULES";
import { PAST_EFFECT_RULES } from "./PAST_EFFECT_RULES";
import { readByRules } from "./readByRules";
import type { TechEffect } from "./TechEffect";

const EFFECT_RULES = [
  ...COUNT_EFFECT_RULES,
  ...ACTION_EFFECT_RULES,
  ...PAST_EFFECT_RULES,
  ...FIXED_EFFECT_RULES,
  ...BONUS_EFFECT_RULES,
];

const JOINED = " and ";

export function readTechEffect(text: string): ReadonlyArray<TechEffect> | undefined {
  const read = readByRules(EFFECT_RULES, text);
  if (read !== undefined || !text.includes(JOINED)) {
    return read;
  }
  const parts = text.split(JOINED).map(readTechEffect);
  return parts.some((part) => part === undefined)
    ? undefined
    : parts.flatMap((part) => part ?? []);
}

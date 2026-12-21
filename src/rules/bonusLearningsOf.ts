import type { BonusLearning } from "../shared/BonusLearning";
import { distinctValues } from "./distinctValues";
import type { NamedTechEffect } from "./NamedTechEffect";
import { readTechEffect } from "./readTechEffect";
import type { TechEffect } from "./TechEffect";

const LEARNED_ELSEWHERE: ReadonlyArray<TechEffect["kind"]> = [
  "forage_bonus",
  "food_limit",
  "resource_limit",
  "lower_upkeep_level",
  "holding_places",
];

function isBonus(effect: TechEffect): boolean {
  return !LEARNED_ELSEWHERE.includes(effect.kind);
}

function bonusesInText(text: string): number {
  return (readTechEffect(text) ?? []).filter(isBonus).length;
}

function techsOfTextOf(
  text: string,
  bonuses: ReadonlyArray<NamedTechEffect>,
): ReadonlyArray<string> {
  const techs = bonuses.filter((bonus) => bonus.text === text).map(({ tech }) => tech);
  const effectsPerText = bonusesInText(text);
  return effectsPerText <= 1
    ? techs
    : techs.flatMap((tech, index) => (index % effectsPerText === 0 ? [tech] : []));
}

export function bonusLearningsOf(
  named: ReadonlyArray<NamedTechEffect>,
): ReadonlyArray<BonusLearning> {
  const bonuses = named.filter(({ effect }) => isBonus(effect));
  return distinctValues(bonuses.map(({ text }) => text)).map((text) => ({
    text,
    from: techsOfTextOf(text, bonuses),
  }));
}

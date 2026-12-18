import type { AbilityView } from "../shared/AbilityView";
import { cardTechsOf } from "../shared/cardTechsOf";
import { GATHERING_EFFECT } from "../shared/GATHERING_EFFECT";
import type { HexEffect } from "../shared/HexEffect";
import type { NamedTechEffect } from "./NamedTechEffect";
import { namedTechEffectsOf } from "./namedTechEffectsOf";
import { SETTLEMENT_HEX_USES } from "./SETTLEMENT_HEX_USES";
import type { Tribe } from "./Tribe";

type AbilityTribe = Pick<
  Tribe,
  "cards" | "complete" | "abilitiesUsed" | "purchases" | "tradedWith" | "settlements"
>;

function usesOf(tribe: AbilityTribe, tech: string): number {
  return tribe.abilitiesUsed.filter((used) => used === tech).length;
}

function choicesOf(gains: ReadonlyArray<HexEffect>): ReadonlyArray<string> {
  return gains.length < 2 ? [] : gains.flatMap((gain) => Object.keys(gain).slice(0, 1));
}

function abilityViewOf(
  tribe: AbilityTribe,
  { tech, text, effect }: NamedTechEffect,
): ReadonlyArray<AbilityView> {
  if (effect.kind === "ability") {
    const isMissingSettlement = effect.needsSettlement && tribe.settlements.length === 0;
    const usesLeft = isMissingSettlement ? 0 : Math.max(0, effect.limit - usesOf(tribe, tech));
    return [{ kind: "ability", tech, text, choices: choicesOf(effect.gains), usesLeft }];
  }
  if (effect.kind === "settlement_birth_ability") {
    const usesLeft =
      tribe.settlements.length === 0 ? 0 : Math.max(0, SETTLEMENT_HEX_USES - usesOf(tribe, tech));
    return [{ kind: "settlement_hex", tech, text, usesLeft }];
  }
  if (effect.kind === "tap_ability") {
    return [{ kind: "tap", tech, text, unit: effect.unit }];
  }
  if (effect.kind === "draw_card") {
    const hasDrawnOrTraded = usesOf(tribe, tech) > 0 || tribe.tradedWith.length > 0;
    return [{ kind: "draw", tech, text, usesLeft: hasDrawnOrTraded ? 0 : 1 }];
  }
  if (effect.kind === "purchase") {
    return [{ kind: "purchase", tech, text, usesLeft: tribe.purchases.includes(tech) ? 0 : 1 }];
  }
  return [];
}

function laterChoicesOf(tribe: AbilityTribe): ReadonlyArray<AbilityView> {
  return [...tribe.cards, ...tribe.complete].flatMap((held) =>
    cardTechsOf(held.card)
      .filter(
        ({ name, effect }) =>
          effect === GATHERING_EFFECT &&
          held.discovered.includes(name) &&
          held.chosen[name] === undefined,
      )
      .map(({ name, effect }) => ({ kind: "later_choice", tech: name, text: effect }) as const),
  );
}

export function abilityViewsOf(
  tribe: AbilityTribe,
  named: ReadonlyArray<NamedTechEffect> = namedTechEffectsOf(tribe),
): ReadonlyArray<AbilityView> {
  return [
    ...named.flatMap((named) => abilityViewOf(tribe, named)),
    ...laterChoicesOf(tribe),
  ];
}

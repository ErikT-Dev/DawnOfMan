import { AGE_UNLOCKS } from "./AGE_UNLOCKS";
import { cardTechsOf } from "../shared/cardTechsOf";
import { completeCard } from "./completeCard";
import { completeFinishedCards } from "./completeFinishedCards";
import type { HeldCard } from "../shared/HeldCard";
import type { LockedPart } from "../shared/LockedPart";
import type { MasterTarget } from "../shared/MasterTarget";
import { masteringsOf } from "../shared/masteringsOf";
import type { Tribe } from "./Tribe";

function withMasteredTech(held: HeldCard, tech: string): HeldCard | undefined {
  const cardTech = cardTechsOf(held.card).find(({ name }) => name === tech);
  if (cardTech === undefined || !held.discovered.includes(tech)) {
    return undefined;
  }
  const masteredSoFar = held.mastered.filter((name) => name === tech).length;
  return masteredSoFar < masteringsOf(cardTech, held.chosen[tech])
    ? { ...held, mastered: [...held.mastered, tech] }
    : undefined;
}

function replaced(
  cards: ReadonlyArray<HeldCard>,
  previous: HeldCard,
  next: HeldCard,
): ReadonlyArray<HeldCard> {
  return cards.map((held) => (held === previous ? next : held));
}

function masteringTech(tribe: Tribe, tech: string): Tribe | undefined {
  const heldCard = tribe.cards.find((held) => withMasteredTech(held, tech) !== undefined);
  const heldMastered = heldCard === undefined ? undefined : withMasteredTech(heldCard, tech);
  if (heldCard !== undefined && heldMastered !== undefined) {
    return completeFinishedCards({
      ...tribe,
      cards: replaced(tribe.cards, heldCard, heldMastered),
    });
  }
  const completeCard = tribe.complete.find((held) => withMasteredTech(held, tech) !== undefined);
  const completeMastered =
    completeCard === undefined ? undefined : withMasteredTech(completeCard, tech);
  return completeCard === undefined || completeMastered === undefined
    ? undefined
    : { ...tribe, complete: replaced(tribe.complete, completeCard, completeMastered) };
}

function masteringCard(tribe: Tribe, card: number): Tribe | undefined {
  const held = tribe.cards.find((candidate) => candidate.card === card);
  if (held === undefined) {
    return undefined;
  }
  const techs = cardTechsOf(card);
  const isReady =
    techs.every(({ name }) => held.discovered.includes(name)) &&
    techs.every((tech) => masteringsOf(tech, held.chosen[tech.name]) === 0);
  return isReady ? completeCard(tribe, held) : undefined;
}

function withParts(
  unlocked: ReadonlyArray<LockedPart>,
  parts: ReadonlyArray<LockedPart>,
): ReadonlyArray<LockedPart> {
  return [...unlocked, ...parts.filter((part) => !unlocked.includes(part))];
}

function masteringAge(tribe: Tribe, age: number): Tribe | undefined {
  const parts = AGE_UNLOCKS[age];
  const canMaster = age >= 1 && age <= tribe.age && !tribe.masteredAges.includes(age);
  return parts === undefined || !canMaster
    ? undefined
    : {
        ...tribe,
        masteredAges: [...tribe.masteredAges, age],
        unlocked: withParts(tribe.unlocked, parts),
      };
}

export function masteredBy(tribe: Tribe, target: MasterTarget): Tribe | undefined {
  switch (target.kind) {
    case "tech":
      return masteringTech(tribe, target.tech);
    case "card":
      return masteringCard(tribe, target.card);
    case "age":
      return masteringAge(tribe, target.age);
  }
}

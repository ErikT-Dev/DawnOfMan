import type { HeldCard } from "../shared/HeldCard";
import type { LockedPart } from "../shared/LockedPart";
import type { MasterTarget } from "../shared/MasterTarget";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { AGE_UNLOCKS } from "./AGE_UNLOCKS";
import { cardTechsOf } from "../shared/cardTechsOf";
import { changeTribe } from "./changeTribe";
import { completeCard } from "./completeCard";
import { completeFinishedCards } from "./completeFinishedCards";
import { CRAFT_PER_MASTERING } from "./CRAFT_PER_MASTERING";
import { eventGainsOf } from "./eventGainsOf";
import { gainCraft } from "./gainCraft";
import { gainHexEffects } from "./gainHexEffects";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import { MASTER_COST } from "./MASTER_COST";
import { masteringsOf } from "../shared/masteringsOf";
import type { Tribe } from "./Tribe";

type MasterAction = Extract<GameAction, { readonly type: "master" }>;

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
    return completeFinishedCards({ ...tribe, cards: replaced(tribe.cards, heldCard, heldMastered) });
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

function masteredBy(tribe: Tribe, target: MasterTarget): Tribe | undefined {
  switch (target.kind) {
    case "tech":
      return masteringTech(tribe, target.tech);
    case "card":
      return masteringCard(tribe, target.card);
    case "age":
      return masteringAge(tribe, target.age);
  }
}

function masteringTribe(tribe: Tribe, target: MasterTarget): Result<Tribe, ReasonCode> {
  const mastered = masteredBy(tribe, target);
  if (mastered === undefined) {
    return { ok: false, error: "nothing_to_master" };
  }
  if (tribe.action < MASTER_COST.action || tribe.resources.Production < MASTER_COST.production) {
    return { ok: false, error: "cannot_pay" };
  }
  const paid = {
    ...mastered,
    action: mastered.action - MASTER_COST.action,
    resources: {
      ...mastered.resources,
      Production: mastered.resources.Production - MASTER_COST.production,
    },
  };
  return gainHexEffects(gainCraft(paid, CRAFT_PER_MASTERING), eventGainsOf(tribe, "mastering"), undefined);
}

export function masterTarget(state: GameState, action: MasterAction): Result<GameState, ReasonCode> {
  return changeTribe(state, action.by, (tribe) => masteringTribe(tribe, action.target));
}

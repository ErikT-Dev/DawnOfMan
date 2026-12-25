import type { HeldCard } from "../shared/HeldCard";
import type { LockedPart } from "../shared/LockedPart";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { CardTech } from "../shared/CardTech";
import { cardTechsOf } from "../shared/cardTechsOf";
import { changeTribe } from "./changeTribe";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { completeFinishedCards } from "./completeFinishedCards";
import type { DiscoverAction } from "./DiscoverAction";
import { DISCOVER_COST } from "../shared/DISCOVER_COST";
import { TECHS_PER_DISCOVERY } from "../shared/TECHS_PER_DISCOVERY";
import { gatheringOptionsOf } from "./gatheringOptionsOf";
import { GATHERING_EFFECT } from "../shared/GATHERING_EFFECT";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";


function techsLeftOn(held: HeldCard): ReadonlyArray<CardTech> {
  return cardTechsOf(held.card).filter(({ name }) => !held.discovered.includes(name));
}

function isChoiceValid(
  tech: CardTech,
  choices: Readonly<Record<string, string>>,
  gatheringOptions: ReadonlyArray<string>,
): boolean {
  const options = tech.effect === GATHERING_EFFECT ? gatheringOptions : choiceOptionsOf(tech.effect);
  const chosen = choices[tech.name];
  return options.length === 0 ? chosen === undefined : options.some((option) => option === chosen);
}

function findDiscoverRejection(
  tribe: Tribe,
  action: DiscoverAction,
  choices: Readonly<Record<string, string>>,
  gatheringOptions: ReadonlyArray<string>,
): ReasonCode | undefined {
  const techsLeft = tribe.cards.flatMap(techsLeftOn);
  const named = techsLeft.filter(({ name }) => action.techs.includes(name));
  if (action.techs.some((tech) => !techsLeft.some(({ name }) => name === tech))) {
    return "tech_not_held";
  }
  const isCountRight =
    named.length === action.techs.length &&
    named.length === Math.min(TECHS_PER_DISCOVERY, techsLeft.length);
  const hasOnlyNamedChoices = Object.keys(choices).every((tech) => action.techs.includes(tech));
  if (!isCountRight || !hasOnlyNamedChoices || !named.every((tech) => isChoiceValid(tech, choices, gatheringOptions))) {
    return "invalid_choice";
  }
  const canPay = tribe.resources.Idea >= DISCOVER_COST.idea && tribe.action >= DISCOVER_COST.action;
  return canPay ? undefined : "cannot_pay";
}

function discoveredOn(
  held: HeldCard,
  techs: ReadonlyArray<string>,
  choices: Readonly<Record<string, string>>,
): HeldCard {
  const onCard = techs.filter((tech) => cardTechsOf(held.card).some(({ name }) => name === tech));
  const chosenNow = Object.fromEntries(
    Object.entries(choices).filter(([tech]) => onCard.includes(tech)),
  );
  return {
    ...held,
    discovered: [...held.discovered, ...onCard],
    chosen: { ...held.chosen, ...chosenNow },
  };
}

function unlockedBy(tribe: Tribe, techs: ReadonlyArray<string>): ReadonlyArray<LockedPart> {
  const unlocking = tribe.cards
    .flatMap(({ card }) => cardTechsOf(card))
    .filter(({ name }) => techs.includes(name))
    .flatMap(({ unlocks }) => unlocks);
  return unlocking.reduce<ReadonlyArray<LockedPart>>(
    (unlocked, part) => (unlocked.includes(part) ? unlocked : [...unlocked, part]),
    tribe.unlocked,
  );
}

function discoveringTribe(
  tribe: Tribe,
  action: DiscoverAction,
  tribes: ReadonlyArray<Tribe>,
): Result<Tribe, ReasonCode> {
  const choices = action.choices ?? {};
  const rejection = findDiscoverRejection(tribe, action, choices, gatheringOptionsOf(tribe, tribes));
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  return {
    ok: true,
    value: completeFinishedCards({
      ...tribe,
      resources: { ...tribe.resources, Idea: tribe.resources.Idea - DISCOVER_COST.idea },
      action: tribe.action - DISCOVER_COST.action,
      cards: tribe.cards.map((held) => discoveredOn(held, action.techs, choices)),
      unlocked: unlockedBy(tribe, action.techs),
    }),
  };
}

export function discoverTechs(
  state: GameState,
  action: DiscoverAction,
): Result<GameState, ReasonCode> {
  return changeTribe(state, action.by, (tribe) => discoveringTribe(tribe, action, state.tribes));
}

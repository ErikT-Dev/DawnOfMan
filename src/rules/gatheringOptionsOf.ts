import { cardTechsOf } from "../shared/cardTechsOf";
import type { CardTech } from "../shared/CardTech";
import { DISCOVERY_CARDS } from "../shared/DISCOVERY_CARDS";
import type { HeldCard } from "../shared/HeldCard";
import { FOOD_TYPES } from "./FOOD_TYPES";
import { techNamed } from "./techNamed";
import { techTextsOf } from "./techTextsOf";
import type { Tribe } from "./Tribe";

const FOOD_TYPE_BONUS = new RegExp(`^(?:${FOOD_TYPES.join("|")}) \\+1 Food$`, "u");

const FOOD_TYPE_BONUS_TECHS: ReadonlyArray<string> = DISCOVERY_CARDS.flatMap(({ techs }) => techs)
  .filter(({ name, effect }) => FOOD_TYPE_BONUS.test(effect) && techNamed(name)?.effect === effect)
  .map(({ name }) => name);

type GatheringTribe = Pick<Tribe, "seat" | "cards" | "complete">;

function discoveredFoodTypeBonusesOf(held: HeldCard): ReadonlyArray<CardTech> {
  return cardTechsOf(held.card).filter(
    ({ name }) => FOOD_TYPE_BONUS_TECHS.includes(name) && held.discovered.includes(name),
  );
}

export function gatheringOptionsOf(
  tribe: GatheringTribe,
  tribes: ReadonlyArray<GatheringTribe>,
): ReadonlyArray<string> {
  const ownTexts = techTextsOf(tribe).map(({ text }) => text);
  return tribes
    .filter((other) => other.seat !== tribe.seat)
    .flatMap((other) => [...other.cards, ...other.complete].flatMap(discoveredFoodTypeBonusesOf))
    .filter(({ effect }) => !ownTexts.includes(effect))
    .map(({ name }) => name);
}

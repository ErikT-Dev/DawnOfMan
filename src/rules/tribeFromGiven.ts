import type { HeldCard } from "../shared/HeldCard";
import type { ResourcePool } from "../shared/ResourcePool";
import type { Upgrades } from "../shared/Upgrades";
import { actionCountOf } from "./actionCountOf";
import { ageOfCompleteCards } from "./ageOfCompleteCards";
import { cardTechsOf } from "../shared/cardTechsOf";
import { masteringsOf } from "../shared/masteringsOf";
import { fullResourcePool } from "./fullResourcePool";
import { fullTraditionCounts } from "./fullTraditionCounts";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";
import { withPiecesNumbered } from "./withPiecesNumbered";
import type { UnitView } from "../shared/UnitView";

const BOX_TEN = 10;

function unitsFrom(given: GivenTribe, fallback: ReadonlyArray<UnitView>): ReadonlyArray<UnitView> {
  if (given.units === undefined) {
    return fallback;
  }
  return given.units.map((unit) => ({
    kind: unit.kind ?? "Human",
    at: unit.at,
    movesUsed: unit.movesUsed ?? 0,
    isTapped: unit.isTapped ?? false,
    isNew: false,
  }));
}

function upgradesFrom(given: GivenTribe, fallback: Upgrades): Upgrades {
  return given.upgrades === undefined ? fallback : { ...fallback, ...given.upgrades };
}

function resourcesFrom(given: GivenTribe, fallback: ResourcePool): ResourcePool {
  return given.resources === undefined ? fallback : fullResourcePool(given.resources);
}

function completeCardFromGiven(card: number): HeldCard {
  const techs = cardTechsOf(card);
  return {
    card,
    discovered: techs.map(({ name }) => name),
    mastered: techs.filter((tech) => masteringsOf(tech, undefined) > 0).map(({ name }) => name),
    chosen: {},
  };
}

export function tribeFromGiven(start: Tribe, givenTribe: GivenTribe, isMapGiven: boolean): Tribe {
  const { complete, ...given } = givenTribe;
  const pieces = withPiecesNumbered(
    unitsFrom(given, isMapGiven ? [] : start.units),
    given.settlements ?? start.settlements,
  );
  const upgrades = upgradesFrom(given, start.upgrades);
  const cards = given.cards ?? start.cards;
  const completeCards = complete === undefined ? start.complete : complete.map(completeCardFromGiven);
  const actionCount = actionCountOf({
    ...pieces,
    upgrades,
    cards,
    complete: completeCards,
    purchases: start.purchases,
  });
  const strength = given.strength ?? start.strength;
  return {
    ...start,
    ...given,
    ...pieces,
    resources: resourcesFrom(given, start.resources),
    traditions:
      given.traditions === undefined ? start.traditions : fullTraditionCounts(given.traditions),
    upgrades,
    actionCount,
    action: given.action ?? actionCount,
    strength,
    strengthInEffect: strength,
    cards,
    complete: completeCards,
    age: complete === undefined ? (given.age ?? start.age) : ageOfCompleteCards(complete),
    boxTenUses: given.markedBoxes?.includes(BOX_TEN) === true ? 1 : start.boxTenUses,
  };
}

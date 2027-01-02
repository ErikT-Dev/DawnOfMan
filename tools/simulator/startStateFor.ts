import { beginMorning } from "../../src/rules/beginMorning.ts";
import { createMatch } from "../../src/rules/createMatch.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { GivenTribe } from "../../src/rules/GivenTribe.ts";
import type { PlayerCount } from "../../src/rules/PlayerCount.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import { cardTechsOf } from "../../src/shared/cardTechsOf.ts";
import type { HeldCard } from "../../src/shared/HeldCard.ts";
import { laterAgeStartFor } from "./laterAgeStartFor.ts";
import { settledStartFor } from "./settledStartFor.ts";
import type { SimulatedStart } from "./SimulatedStart.ts";
import { STOCKED_TRIBE } from "./STOCKED_TRIBE.ts";

function stockedCard(tribe: Tribe): HeldCard {
  const card = STOCKED_TRIBE.ageOneCards[tribe.seat - 1] ?? STOCKED_TRIBE.ageOneCards[0];
  const discovered = cardTechsOf(card)
    .slice(0, STOCKED_TRIBE.techsDiscovered)
    .map(({ name }) => name);
  return { card, discovered, mastered: [], chosen: {} };
}

function stockedTribe(tribe: Tribe): GivenTribe {
  return {
    units: tribe.units.map((unit, index) => ({
      at: unit.at,
      kind: STOCKED_TRIBE.unitKinds[index] ?? "Human",
    })),
    unlocked: STOCKED_TRIBE.unlocked,
    strength: STOCKED_TRIBE.strength,
    upgrades: STOCKED_TRIBE.upgrades,
    resources: STOCKED_TRIBE.resources,
    resourceLimit: STOCKED_TRIBE.resourceLimit,
    cards: [stockedCard(tribe)],
  };
}

export function startStateFor(
  players: PlayerCount,
  seed: number,
  start: SimulatedStart,
): GameState {
  if (start === "later_age") {
    return laterAgeStartFor(players, seed);
  }
  if (start === "settled") {
    return settledStartFor(players, seed);
  }
  const dealt = createMatch(players, seed, 0).state;
  if (start === "dealt") {
    return dealt;
  }
  const tribes = Object.fromEntries(dealt.tribes.map((tribe) => [tribe.seat, stockedTribe(tribe)]));
  return beginMorning(createStateFromGiven({ players, seed, tribes }));
}

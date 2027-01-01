import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { abilityForNeed } from "./abilityForNeed";
import { createIntents } from "./createIntents";
import { experimentIntents } from "./experimentIntents";
import { experienceIntent } from "./experienceIntent";
import { exploreForFood } from "./exploreForFood";
import { fewestMasteringsChoices } from "./fewestMasteringsChoices";
import { forageForNeed } from "./forageForNeed";
import { freeNeighbours } from "./freeNeighbours";
import { isInhospitableHex } from "./isInhospitableHex";
import { masteringsNeededFor } from "./masteringsNeededFor";
import { masterIntents } from "./masterIntents";
import { movableUnits } from "./movableUnits";
import { moreResourcesIntent } from "./moreResourcesIntent";
import { mustFeedFirst } from "./mustFeedFirst";
import { neededForage } from "./neededForage";
import { nextToLearnIntents } from "./nextToLearnIntents";
import { pickOne } from "./pickOne";
import { scoutIntents } from "./scoutIntents";
import { settlementIntents } from "./settlementIntents";
import { takeCardIntents } from "./takeCardIntents";
import { withDiscoverChoices } from "./withDiscoverChoices";

const PRODUCTION_SPARED_FOR_AGES = 2;

function movesOffInhospitableHexes(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  return movableUnits(tribe)
    .filter((unit) => isInhospitableHex(view, unit.at))
    .flatMap((unit) =>
      freeNeighbours(view, tribe, unit.at).map((to): GameIntent => ({
        type: "move",
        from: unit.at,
        to,
      })),
    );
}

function scoutsOffInhospitableHexes(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  return scoutIntents(view, tribe).filter(({ unit }) => isInhospitableHex(view, unit));
}

function discoverIntent(
  view: PlayerView,
  tribe: TribeView,
  random: () => number,
): GameIntent | undefined {
  const picked = pickOne(nextToLearnIntents(tribe), random);
  return picked === undefined
    ? undefined
    : fewestMasteringsChoices(tribe, withDiscoverChoices(view, tribe, picked, random));
}

function masterIntent(tribe: TribeView, random: () => number): GameIntent | undefined {
  const intents = masterIntents(tribe);
  const forCards = intents.filter(
    (intent) => intent.type === "master" && intent.target.kind !== "age",
  );
  const canSpare = tribe.resources.Production >= PRODUCTION_SPARED_FOR_AGES;
  return pickOne(forCards.length > 0 || !canSpare ? forCards : intents, random);
}

function takeCardIntent(
  view: PlayerView,
  tribe: TribeView,
  random: () => number,
): GameIntent | undefined {
  const intents = takeCardIntents(view, tribe).flatMap((intent) =>
    intent.type === "take_card" ? [intent] : [],
  );
  const fewest = Math.min(...intents.map(({ card }) => masteringsNeededFor(card)));
  return pickOne(
    intents.filter(({ card }) => masteringsNeededFor(card) === fewest),
    random,
  );
}

function cardIntent(
  view: PlayerView,
  tribe: TribeView,
  random: () => number,
): GameIntent | undefined {
  return (
    experienceIntent(tribe) ??
    masterIntent(tribe, random) ??
    discoverIntent(view, tribe, random) ??
    takeCardIntent(view, tribe, random) ??
    pickOne(experimentIntents(view, tribe), random)
  );
}

export function choosePlannedIntent(
  view: PlayerView,
  tribe: TribeView,
  random: () => number,
): GameIntent | undefined {
  const feeding = mustFeedFirst(tribe) ? forageForNeed(view, tribe, "Food", random) : undefined;
  return (
    pickOne(movesOffInhospitableHexes(view, tribe), random) ??
    pickOne(scoutsOffInhospitableHexes(view, tribe), random) ??
    feeding ??
    pickOne(exploreForFood(view, tribe), random) ??
    moreResourcesIntent(tribe) ??
    cardIntent(view, tribe, random) ??
    pickOne(settlementIntents(view, tribe), random) ??
    pickOne(
      tribe.resources.Birth >= tribe.units.length ? createIntents(view, tribe) : [],
      random,
    ) ??
    forageForNeed(view, tribe, neededForage(tribe), random) ??
    pickOne(abilityForNeed(view, tribe, neededForage(tribe)), random)
  );
}

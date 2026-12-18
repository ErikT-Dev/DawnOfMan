import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { approachMoves } from "./approachMoves";
import { attackIntents } from "./attackIntents";
import { createIntents } from "./createIntents";
import { domesticateIntents } from "./domesticateIntents";
import { exhaustionIntents } from "./exhaustionIntents";
import { faceUpHexAt } from "./faceUpHexAt";
import { forageIntents } from "./forageIntents";
import { freeNeighbours } from "./freeNeighbours";
import { huntIntents } from "./huntIntents";
import { movableUnits } from "./movableUnits";
import { pickWeighted } from "./pickWeighted";
import { scoutIntents } from "./scoutIntents";
import { settlementIntents } from "./settlementIntents";
import { tradeIntents } from "./tradeIntents";
import { traditionIntents } from "./traditionIntents";
import { trainIntents } from "./trainIntents";

const WEIGHTS = {
  feedingWhenHungry: 20,
  attack: 40,
  settlement: 30,
  domestication: 20,
  tradition: 6,
  trade: 6,
  forage: 4,
  approach: 4,
  warriorApproach: 12,
  feeding: 2,
  scout: 2,
  wander: 1,
  train: 1,
  create: 1,
  exhaustion: 1,
} as const;

const FOOD_EATEN_PER_UNIT = 2;

function wanderMoves(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  return movableUnits(tribe).flatMap((unit) =>
    freeNeighbours(view, tribe, unit.at).map((to): GameIntent => ({
      type: "move",
      from: unit.at,
      to,
    })),
  );
}

function isFoodForage(view: PlayerView, intent: GameIntent): boolean {
  return intent.type === "forage" && faceUpHexAt(view, intent.at)?.forage === "Food";
}

function isWarriorMove(tribe: TribeView, intent: GameIntent): boolean {
  return (
    intent.type === "move" &&
    tribe.units.some((unit) => unit.at === intent.from && unit.kind !== "Human")
  );
}

export function chooseUnitIntent(
  view: PlayerView,
  tribe: TribeView,
  random: () => number,
): GameIntent | undefined {
  const forages = forageIntents(view, tribe);
  const feeding = [
    ...huntIntents(view, tribe),
    ...forages.filter((intent) => isFoodForage(view, intent)),
  ];
  const approaches = approachMoves(view, tribe);
  const isHungry = tribe.food < tribe.units.length * FOOD_EATEN_PER_UNIT;
  return pickWeighted(
    [
      { weight: isHungry ? WEIGHTS.feedingWhenHungry : WEIGHTS.feeding, choices: feeding },
      { weight: WEIGHTS.attack, choices: attackIntents(view, tribe) },
      { weight: WEIGHTS.settlement, choices: settlementIntents(view, tribe) },
      { weight: WEIGHTS.domestication, choices: domesticateIntents(view, tribe) },
      { weight: WEIGHTS.tradition, choices: traditionIntents(tribe) },
      { weight: WEIGHTS.trade, choices: tradeIntents(view, tribe, random) },
      { weight: WEIGHTS.forage, choices: forages.filter((intent) => !isFoodForage(view, intent)) },
      {
        weight: WEIGHTS.warriorApproach,
        choices: approaches.filter((move) => isWarriorMove(tribe, move)),
      },
      {
        weight: WEIGHTS.approach,
        choices: approaches.filter((move) => !isWarriorMove(tribe, move)),
      },
      { weight: WEIGHTS.scout, choices: scoutIntents(view, tribe) },
      { weight: WEIGHTS.wander, choices: wanderMoves(view, tribe) },
      { weight: WEIGHTS.train, choices: trainIntents(tribe) },
      { weight: WEIGHTS.create, choices: createIntents(view, tribe) },
      { weight: WEIGHTS.exhaustion, choices: exhaustionIntents(view, tribe) },
    ],
    random,
  );
}

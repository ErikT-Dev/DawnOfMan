import { CRAFT_PER_EXPERIENCE } from "../../src/rules/CRAFT_PER_EXPERIENCE.ts";
import { EXPERIENCE_LIMIT } from "../../src/shared/EXPERIENCE_LIMIT.ts";
import { foodLimitOf } from "../../src/rules/foodLimitOf.ts";
import { healthLimitOf } from "../../src/rules/healthLimitOf.ts";
import { resourceLimitOf } from "../../src/rules/resourceLimitOf.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { resourcesHeldCount } from "../../src/rules/resourcesHeldCount.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import { UPKEEP_LEVEL_BOUNDS } from "../../src/shared/UPKEEP_LEVEL_BOUNDS.ts";
import { upkeepLevelOf } from "../../src/rules/upkeepLevelOf.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

type Track = {
  readonly name: string;
  readonly value: number;
  readonly lowest: number;
  readonly highest: number;
};

function isWithin(value: number, lowest: number, highest: number): boolean {
  return value >= lowest && value <= highest;
}

function poolProblems(tribe: Tribe): ReadonlyArray<InvariantFinding> {
  const held = resourcesHeldCount(tribe.resources);
  const negative = Object.entries(tribe.resources).filter(([, count]) => count < 0);
  const problems = [
    ...(held > resourceLimitOf(tribe)
      ? [`holds ${String(held)} resources over its limit of ${String(resourceLimitOf(tribe))}`]
      : []),
    ...(tribe.resources.Idea > 1 ? [`holds ${String(tribe.resources.Idea)} Ideas`] : []),
    ...negative.map(([resource, count]) => `holds ${String(count)} ${resource}`),
  ];
  return problems.map((problem) => ({
    id: "pool-within-limit",
    problem: `seat ${String(tribe.seat)} ${problem}`,
  }));
}

function lowestHealth(state: GameState, tribe: Tribe): number {
  const isChoosingUnit =
    state.waitingChoice?.kind === "lose_unit" && state.waitingChoice.by === tribe.seat;
  return isChoosingUnit ? 0 : 1;
}

function trackProblems(state: GameState, tribe: Tribe): ReadonlyArray<InvariantFinding> {
  const tracks: ReadonlyArray<Track> = [
    { name: "Food", value: tribe.food, lowest: 0, highest: foodLimitOf(tribe) },
    {
      name: "Health",
      value: tribe.health,
      lowest: lowestHealth(state, tribe),
      highest: healthLimitOf(tribe),
    },
    { name: "experience", value: tribe.experience, lowest: 0, highest: EXPERIENCE_LIMIT },
    { name: "craft", value: tribe.craft, lowest: 0, highest: CRAFT_PER_EXPERIENCE - 1 },
    {
      name: "upkeep level",
      value: upkeepLevelOf(tribe),
      lowest: UPKEEP_LEVEL_BOUNDS.lowest,
      highest: UPKEEP_LEVEL_BOUNDS.highest,
    },
  ];
  return tracks
    .filter(({ value, lowest, highest }) => !isWithin(value, lowest, highest))
    .map(({ name, value, lowest, highest }) => ({
      id: "tracks-within-bounds",
      problem: `seat ${String(tribe.seat)}'s ${name} is ${String(value)}, outside ${String(lowest)} to ${String(highest)}`,
    }));
}

function countProblems(tribe: Tribe): ReadonlyArray<InvariantFinding> {
  return [
    { name: "Action", value: tribe.action },
    { name: "Influence", value: tribe.influence },
  ]
    .filter(({ value }) => value < 0)
    .map(({ name, value }) => ({
      id: "counts-not-negative",
      problem: `seat ${String(tribe.seat)} has ${String(value)} ${name} left`,
    }));
}

export function findTribeProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  return state.tribes.flatMap((tribe) => [
    ...poolProblems(tribe),
    ...trackProblems(state, tribe),
    ...countProblems(tribe),
  ]);
}

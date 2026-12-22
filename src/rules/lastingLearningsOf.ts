import type { LastingLearning } from "../shared/LastingLearning";
import { changeLearningsOf } from "./changeLearningsOf";
import type { NamedTechEffect } from "./NamedTechEffect";
import type { Tribe } from "./Tribe";
import { unlockedLearningsOf } from "./unlockedLearningsOf";

type LearningTribe = Parameters<typeof changeLearningsOf>[0] &
  Parameters<typeof unlockedLearningsOf>[0] &
  Pick<Tribe, "homeTerrain">;

function homeTerrainLearningsOf(tribe: LearningTribe): ReadonlyArray<LastingLearning> {
  const times = tribe.traditions["Choose home terrain"];
  return tribe.homeTerrain === null
    ? []
    : [
        {
          kind: "home_terrain",
          terrain: tribe.homeTerrain,
          from: { kind: "tradition", tradition: "Choose home terrain", times },
        },
      ];
}

function freeLearningsOf(tribe: LearningTribe): ReadonlyArray<LastingLearning> {
  const exhaustion = tribe.traditions["Free exhaustion"];
  const recovery = tribe.traditions["Free recovery"];
  return [
    ...(exhaustion > 0
      ? [
          {
            kind: "free",
            part: "hex exhaustion",
            from: { kind: "tradition", tradition: "Free exhaustion", times: exhaustion },
          } as const,
        ]
      : []),
    ...(recovery > 0
      ? [
          {
            kind: "free",
            part: "hex recovery",
            from: { kind: "tradition", tradition: "Free recovery", times: recovery },
          } as const,
        ]
      : []),
  ];
}

export function lastingLearningsOf(
  tribe: LearningTribe,
  named: ReadonlyArray<NamedTechEffect>,
): ReadonlyArray<LastingLearning> {
  return [
    ...unlockedLearningsOf(tribe),
    ...homeTerrainLearningsOf(tribe),
    ...changeLearningsOf(tribe, named),
    ...freeLearningsOf(tribe),
    ...tribe.domesticated.map(({ kind }) => ({ kind: "domestication", domestication: kind }) as const),
  ];
}

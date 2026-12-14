import { EXHAUSTION_COUNTERS } from "../../src/rules/EXHAUSTION_COUNTERS.ts";
import { exhaustionCountersOnMap } from "../../src/rules/exhaustionCountersOnMap.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import { UNIT_LIMITS } from "../../src/rules/UNIT_LIMITS.ts";
import { UNIT_KINDS } from "../../src/shared/UNIT_KINDS.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

function unitLimitProblems(tribe: Tribe): ReadonlyArray<InvariantFinding> {
  return UNIT_KINDS.flatMap((kind) => {
    const count = tribe.units.filter((unit) => unit.kind === kind).length;
    return count > UNIT_LIMITS[kind]
      ? [
          {
            id: "unit-limits",
            problem: `seat ${String(tribe.seat)} has ${String(count)} ${kind} units, over the limit of ${String(UNIT_LIMITS[kind])}`,
          },
        ]
      : [];
  });
}

function counterProblems(state: GameState, tribe: Tribe): ReadonlyArray<InvariantFinding> {
  const onMap = exhaustionCountersOnMap(state, tribe.seat);
  const total = onMap + tribe.exhaustionCounters;
  return total === EXHAUSTION_COUNTERS && tribe.exhaustionCounters >= 0
    ? []
    : [
        {
          id: "exhaustion-counters-conserved",
          problem: `seat ${String(tribe.seat)} has ${String(onMap)} exhaustion counters on the map and ${String(tribe.exhaustionCounters)} in its supply`,
        },
      ];
}

export function findLimitProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  return state.tribes.flatMap((tribe) => [
    ...unitLimitProblems(tribe),
    ...counterProblems(state, tribe),
  ]);
}

import { hasTribeLeft } from "../../src/rules/hasTribeLeft.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { LandType } from "../../src/shared/LandType.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import { isUnlocked } from "../../src/rules/isUnlocked.ts";
import { findCardProblems } from "./findCardProblems.ts";
import { findLimitProblems } from "./findLimitProblems.ts";
import { findOrderProblems } from "./findOrderProblems.ts";
import { findSettlementProblems } from "./findSettlementProblems.ts";
import { findTimeBankProblems } from "./findTimeBankProblems.ts";
import { findTribeProblems } from "./findTribeProblems.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

function crowdedHexes(state: GameState): ReadonlyArray<InvariantFinding> {
  const places = state.tribes.flatMap((tribe) => tribe.units.map((unit) => unit.at));
  return places
    .filter((at, index) => places.indexOf(at) !== index)
    .map((at) => ({ id: "one-unit-per-hex", problem: `hex ${at} holds more than one unit` }));
}

function canStandOn(tribe: Tribe, land: LandType): boolean {
  return land === "Sea" ? isUnlocked(tribe, "crossing the sea") : land !== "Mountain Belt";
}

function badStandings(state: GameState): ReadonlyArray<InvariantFinding> {
  return state.tribes.flatMap((tribe) =>
    tribe.units.flatMap((unit) => {
      const hex = state.hexes.find((candidate) => candidate.at === unit.at);
      const where = `seat ${String(tribe.seat)}'s ${unit.kind} on ${unit.at}`;
      if (hex === undefined) {
        return [{ id: "units-on-face-up-hexes", problem: `${where} is off the map` }];
      }
      if (!hex.isFaceUp || !canStandOn(tribe, hex.land)) {
        const how = hex.isFaceUp ? hex.land : "a face-down hex";
        return [{ id: "units-on-face-up-hexes", problem: `${where} stands on ${how}` }];
      }
      return [];
    }),
  );
}

function turnProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  const holders = state.tribes.filter(
    (tribe) => tribe.seat === state.turn && (state.winners !== null || !hasTribeLeft(tribe)),
  );
  return holders.length === 1
    ? []
    : [
        {
          id: "one-turn-at-a-time",
          problem: `${String(holders.length)} seats still in the match hold turn ${String(state.turn)}`,
        },
      ];
}

export function findStateProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  return [
    ...crowdedHexes(state),
    ...badStandings(state),
    ...turnProblems(state),
    ...findCardProblems(state),
    ...findTribeProblems(state),
    ...findLimitProblems(state),
    ...findOrderProblems(state),
    ...findSettlementProblems(state),
    ...findTimeBankProblems(state),
  ];
}

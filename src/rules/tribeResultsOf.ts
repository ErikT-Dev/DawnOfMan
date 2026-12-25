import { endPointLinesOf } from "./endPointLinesOf";
import { endPointsOf } from "./endPointsOf";
import type { GameState } from "./GameState";
import { hasTribeLeft } from "./hasTribeLeft";
import { settlementCountsOf } from "./settlementCountsOf";
import type { Tribe } from "./Tribe";
import type { TribeResult } from "../shared/TribeResult";

type RecordedTribe = Tribe & { readonly completeCards: number };

function asRecorded(tribe: Tribe): RecordedTribe {
  return { ...tribe, completeCards: tribe.complete.length, ...tribe.departure };
}

function totalOf(tribe: Tribe): number {
  return tribe.victoryPoints + endPointsOf(tribe);
}

function isPlacedBefore(first: Tribe, second: Tribe): boolean {
  if (first.departure !== null && second.departure !== null) {
    return first.departure.leftAt > second.departure.leftAt;
  }
  if (hasTribeLeft(first) || hasTribeLeft(second)) {
    return hasTribeLeft(second);
  }
  return totalOf(first) > totalOf(second);
}

function resultOf({ winners }: GameState, tribe: Tribe): TribeResult["result"] {
  if (hasTribeLeft(tribe)) {
    return "left";
  }
  return winners?.includes(tribe.seat) === true ? "won" : "lost";
}

export function tribeResultsOf(state: GameState): ReadonlyArray<TribeResult> {
  const tribes = state.tribes.map(asRecorded);
  return tribes
    .map((tribe) => ({
      seat: tribe.seat,
      result: resultOf(state, tribe),
      leftInRound: tribe.departure?.round ?? null,
      place: 1 + tribes.filter((other) => isPlacedBefore(other, tribe)).length,
      victoryPoints: tribe.victoryPoints,
      endPoints: endPointLinesOf(tribe),
      age: tribe.age,
      settlements: settlementCountsOf(tribe),
      completeCards: tribe.completeCards,
    }))
    .sort((first, second) => first.place - second.place);
}

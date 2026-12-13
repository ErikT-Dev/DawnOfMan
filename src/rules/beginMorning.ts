import { actionCountOf } from "./actionCountOf";
import type { GameState } from "./GameState";
import { influenceCountOf } from "./influenceCountOf";
import { resourcesHeldCount } from "./resourcesHeldCount";
import type { Tribe } from "./Tribe";

function isSummerRound(round: number): boolean {
  return round % 2 === 1;
}

function withSummerIdea(tribe: Tribe): Tribe {
  const isIdeaKept =
    tribe.resources.Idea === 0 && resourcesHeldCount(tribe.resources) < tribe.resourceLimit;
  return isIdeaKept ? { ...tribe, resources: { ...tribe.resources, Idea: 1 } } : tribe;
}

function refilled(tribe: Tribe, tribes: ReadonlyArray<Tribe>): Tribe {
  const actionCount = actionCountOf(tribe);
  const influenceCount = influenceCountOf(tribe, tribes);
  return {
    ...tribe,
    actionCount,
    action: actionCount,
    influenceCount,
    influence: influenceCount,
    units: tribe.units.map((unit) => ({ ...unit, movesUsed: 0 })),
  };
}

export function beginMorning(state: GameState): GameState {
  const tribes = state.tribes.map((tribe) =>
    tribe.seat === state.turn ? { ...tribe, strengthInEffect: tribe.strength } : tribe,
  );
  return {
    ...state,
    tribes: tribes.map((tribe) => {
      if (tribe.seat !== state.turn) {
        return tribe;
      }
      const morningTribe = refilled(tribe, tribes);
      return isSummerRound(state.round) ? withSummerIdea(morningTribe) : morningTribe;
    }),
  };
}

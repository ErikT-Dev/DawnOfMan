import { resourceLimitOf } from "./resourceLimitOf";
import type { WaitingChoice } from "../shared/WaitingChoice";
import { actionCountOf } from "./actionCountOf";
import { gainHexEffects } from "./gainHexEffects";
import { gainResource } from "./gainResource";
import type { GameState } from "./GameState";
import { influenceCountOf } from "./influenceCountOf";
import { resourcesHeldCount } from "./resourcesHeldCount";
import { seasonOf } from "./seasonOf";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

function withLeaderlessGains(tribe: Tribe): Tribe {
  if (tribe.units.some((unit) => unit.kind === "Leader")) {
    return tribe;
  }
  const gains = techEffectsOf(tribe).flatMap((effect) =>
    effect.kind === "no_leader_gain" ? [effect.gain] : [],
  );
  const gained = gainHexEffects(tribe, gains, undefined);
  return gained.ok ? gained.value : tribe;
}

function refilled(tribe: Tribe, tribes: ReadonlyArray<Tribe>): Tribe {
  const actionCount = actionCountOf(tribe);
  const influenceCount = influenceCountOf(tribe, tribes);
  return {
    ...withLeaderlessGains(tribe),
    actionCount,
    action: actionCount,
    influenceCount,
    influence: influenceCount,
    unspentInfluence: 0,
    units: tribe.units.map((unit) => ({ ...unit, movesUsed: 0, isNew: false })),
  };
}

function isIdeaMeetingFullPool(tribe: Tribe): boolean {
  return tribe.resources.Idea === 0 && resourcesHeldCount(tribe.resources) >= resourceLimitOf(tribe);
}

function withSummerIdea(state: GameState, tribe: Tribe): GameState {
  if (isIdeaMeetingFullPool(tribe)) {
    const choice: WaitingChoice = { kind: "make_room", by: tribe.seat, resource: "Idea" };
    return { ...state, waitingChoice: choice };
  }
  const gained = gainResource(tribe, "Idea", undefined);
  const tribes = state.tribes.map((candidate) =>
    candidate.seat === tribe.seat && gained.ok ? gained.value : candidate,
  );
  return { ...state, tribes };
}

export function beginMorning(state: GameState): GameState {
  const strengthUpdated = state.tribes.map((tribe) =>
    tribe.seat === state.turn ? { ...tribe, strengthInEffect: tribe.strength } : tribe,
  );
  const tribes = strengthUpdated.map((tribe) =>
    tribe.seat === state.turn ? refilled(tribe, strengthUpdated) : tribe,
  );
  const morningTribe = tribes.find((tribe) => tribe.seat === state.turn);
  const refilledState = { ...state, tribes };
  return seasonOf(state.round) === "summer" && morningTribe !== undefined
    ? withSummerIdea(refilledState, morningTribe)
    : refilledState;
}

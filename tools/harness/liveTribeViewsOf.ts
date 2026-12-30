import { clockViewOf } from "../../src/rules/clockViewOf.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { tribeViewOf } from "../../src/rules/tribeViewOf.ts";
import { liveTimeBankMsOf } from "../../src/shared/liveTimeBankMsOf.ts";
import type { TribeView } from "../../src/shared/TribeView.ts";

export function liveTribeViewsOf(state: GameState, now: number): ReadonlyArray<TribeView> {
  const clock = clockViewOf(state);
  return state.tribes
    .map((tribe) => tribeViewOf(tribe, state))
    .map((tribe) => ({ ...tribe, timeBankMs: liveTimeBankMsOf(tribe, clock, now) }));
}

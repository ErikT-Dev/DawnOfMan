import type { ScoutingView } from "../shared/ScoutingView";
import { findEntryRejection } from "./findEntryRejection";
import type { GameState } from "./GameState";
import type { Tribe } from "./Tribe";
import { uncoverableHexesOf } from "./uncoverableHexesOf";

export function scoutingViewOf(state: GameState, viewer: Tribe): ScoutingView | null {
  const { scouting } = state;
  if (scouting === null || viewer.seat !== state.turn) {
    return null;
  }
  const { unit, opened } = scouting;
  const canUncover = uncoverableHexesOf(state, viewer, scouting);
  const canEnter = opened.filter(
    (to) => findEntryRejection(state, { tribe: viewer, from: unit, to }) === undefined,
  );
  return { unit, opened, canUncover, canEnter: canUncover.length > 0 ? [] : canEnter };
}

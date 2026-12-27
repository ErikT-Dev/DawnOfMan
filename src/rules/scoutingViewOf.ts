import type { ScoutingView } from "../shared/ScoutingView";
import { closedTileReasonOf } from "./closedTileReasonOf";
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
  if (canUncover.length > 0) {
    return { unit, opened, canUncover, canEnter: [], cannotEnter: [] };
  }
  const canEnter = opened.filter(
    (to) => findEntryRejection(state, { tribe: viewer, from: unit, to }) === undefined,
  );
  const cannotEnter = opened.flatMap((at) => {
    const hex = state.hexes.find((candidate) => candidate.at === at);
    const why =
      hex === undefined
        ? null
        : closedTileReasonOf(state, { tribe: viewer, from: unit, to: at }, hex);
    return why === null ? [] : [{ at, why }];
  });
  return { unit, opened, canUncover, canEnter, cannotEnter };
}

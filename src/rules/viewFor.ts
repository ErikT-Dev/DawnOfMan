import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";
import { gatheringOptionsOf } from "./gatheringOptionsOf";
import type { SharedView } from "./SharedView";
import { sharedViewOf } from "./sharedViewOf";

export function viewFor(
  state: GameState,
  seat: Seat,
  stateVersion: number,
  shared: SharedView = sharedViewOf(state),
): PlayerView {
  const viewer = state.tribes.find((tribe) => tribe.seat === seat);
  return {
    seat,
    stateVersion,
    ...shared,
    gatheringOptions: viewer === undefined ? [] : gatheringOptionsOf(viewer, state.tribes),
    waitingChoice: state.waitingChoice,
  };
}

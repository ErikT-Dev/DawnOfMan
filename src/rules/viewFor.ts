import type { HexView } from "../shared/HexView";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import type { GameState } from "./GameState";
import { gatheringOptionsOf } from "./gatheringOptionsOf";
import { hexViewOf } from "./hexViewOf";
import { ownViewOf } from "./ownViewOf";
import type { SharedView } from "./SharedView";
import { sharedViewOf } from "./sharedViewOf";
import type { Tribe } from "./Tribe";

function hexViewsForViewer(
  state: GameState,
  viewer: Tribe | undefined,
  hexes: ReadonlyArray<HexView>,
): ReadonlyArray<HexView> {
  const birthHex = viewer?.settlementBirthHex ?? null;
  const mapHex = state.hexes.find((hex) => hex.at === birthHex);
  if (viewer === undefined || mapHex === undefined) {
    return hexes;
  }
  return hexes.map((hex) => (hex.at === birthHex ? hexViewOf(mapHex, state.events, viewer) : hex));
}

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
    hexes: hexViewsForViewer(state, viewer, shared.hexes),
    gatheringOptions: viewer === undefined ? [] : gatheringOptionsOf(viewer, state.tribes),
    waitingChoice: state.waitingChoice,
    own: ownViewOf(state, viewer, shared.hexes),
  };
}

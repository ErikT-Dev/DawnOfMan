import type { GameState } from "../rules/GameState";
import type { SharedView } from "../rules/SharedView";
import { sharedViewOf } from "../rules/sharedViewOf";
import { viewFor } from "../rules/viewFor";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { ViewMessage } from "../shared/ViewMessage";
import type { RoomPlayer } from "./RoomPlayer";

export function viewMessageFor(
  state: GameState,
  player: RoomPlayer,
  shared: SharedView = sharedViewOf(state),
): ViewMessage {
  return {
    type: "view",
    protocolVersion: PROTOCOL_VERSION,
    view: viewFor(state, player.seat, player.stateVersion, shared),
  };
}

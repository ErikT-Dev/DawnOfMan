import type { GameState } from "../rules/GameState";
import { viewFor } from "../rules/viewFor";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { ViewMessage } from "../shared/ViewMessage";
import type { RoomPlayer } from "./RoomPlayer";

export function viewMessageFor(state: GameState, player: RoomPlayer): ViewMessage {
  return {
    type: "view",
    protocolVersion: PROTOCOL_VERSION,
    view: viewFor(state, player.seat, player.stateVersion),
  };
}

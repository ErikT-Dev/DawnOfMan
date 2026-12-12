import type { GameState } from "../rules/GameState";
import type { RoomPlayer } from "./RoomPlayer";

export type SavedRoomState = {
  readonly game: GameState;
  readonly players: ReadonlyArray<RoomPlayer>;
};

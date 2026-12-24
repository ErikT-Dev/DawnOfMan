import type { PublicRoomPlayerView } from "./PublicRoomPlayerView";
import type { RoomSize } from "./RoomSize";

export type PublicRoomView = {
  readonly code: string;
  readonly size: RoomSize;
  readonly players: ReadonlyArray<PublicRoomPlayerView>;
};

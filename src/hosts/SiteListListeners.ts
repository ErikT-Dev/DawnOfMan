import type { OnlinePlayerView } from "../shared/OnlinePlayerView";
import type { PublicRoomView } from "../shared/PublicRoomView";

export type SiteListListeners = {
  readonly onPlayers: (players: ReadonlyArray<OnlinePlayerView>) => void;
  readonly onPublicRooms: (rooms: ReadonlyArray<PublicRoomView>) => void;
};

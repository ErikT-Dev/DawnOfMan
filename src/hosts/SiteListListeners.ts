import type { OnlinePlayerView } from "../shared/OnlinePlayerView";
import type { PublicRoomView } from "../shared/PublicRoomView";
import type { SavedGameView } from "../shared/SavedGameView";

export type SiteListListeners = {
  readonly onPlayers: (players: ReadonlyArray<OnlinePlayerView>) => void;
  readonly onPublicRooms: (rooms: ReadonlyArray<PublicRoomView>) => void;
  readonly onSavedGames: (games: ReadonlyArray<SavedGameView>) => void;
  readonly onMaintenance: () => void;
};

import type { PlayersOnlineMessage } from "./PlayersOnlineMessage";
import type { PublicRoomsMessage } from "./PublicRoomsMessage";
import type { SavedGamesMessage } from "./SavedGamesMessage";

export type SiteListMessage = PlayersOnlineMessage | PublicRoomsMessage | SavedGamesMessage;

import type { OwnEmail } from "./OwnEmail";
import type { PlayerIcon } from "./PlayerIcon";
import type { RoomView } from "./RoomView";
import type { SavedGameView } from "./SavedGameView";

export type SiteView = {
  readonly username: string;
  readonly icon: PlayerIcon;
  readonly isRegistered: boolean;
  readonly email: OwnEmail | null;
  readonly room: RoomView | null;
  readonly savedGames: ReadonlyArray<SavedGameView>;
};

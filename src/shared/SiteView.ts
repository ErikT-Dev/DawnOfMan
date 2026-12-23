import type { PlayerIcon } from "./PlayerIcon";
import type { RoomView } from "./RoomView";

export type SiteView = {
  readonly username: string;
  readonly icon: PlayerIcon;
  readonly isRegistered: boolean;
  readonly room: RoomView | null;
};

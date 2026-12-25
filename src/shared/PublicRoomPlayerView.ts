import type { AccountId } from "./AccountId";
import type { PlayerIcon } from "./PlayerIcon";

export type PublicRoomPlayerView = {
  readonly account: AccountId | null;
  readonly username: string;
  readonly icon: PlayerIcon;
};

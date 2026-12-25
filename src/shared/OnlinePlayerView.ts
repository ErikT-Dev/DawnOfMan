import type { AccountId } from "./AccountId";
import type { PlayerIcon } from "./PlayerIcon";
import type { PlayerStatus } from "./PlayerStatus";

export type OnlinePlayerView = {
  readonly account: AccountId;
  readonly username: string;
  readonly icon: PlayerIcon;
  readonly status: PlayerStatus;
};

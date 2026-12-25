import type { AccountId } from "./AccountId";
import type { PlayerIcon } from "./PlayerIcon";

export type HistoryPlayerView = {
  readonly account: AccountId;
  readonly username: string;
  readonly icon: PlayerIcon;
};

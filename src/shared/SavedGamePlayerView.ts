import type { AccountId } from "./AccountId";
import type { PlayerIcon } from "./PlayerIcon";

export type SavedGamePlayerView = {
  readonly account: AccountId | null;
  readonly username: string;
  readonly icon: PlayerIcon;
  readonly hasLeft: boolean;
  readonly isWaiting: boolean;
};

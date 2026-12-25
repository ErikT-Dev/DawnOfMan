import type { PlayerIcon } from "../shared/PlayerIcon";
import type { AccountId } from "../shared/AccountId";

export type RoomPlace = {
  readonly account: AccountId;
  readonly username: string;
  readonly icon: PlayerIcon;
};

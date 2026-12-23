import type { PlayerIcon } from "../shared/PlayerIcon";
import type { AccountId } from "./AccountId";

export type RoomPlace = {
  readonly account: AccountId;
  readonly username: string;
  readonly icon: PlayerIcon;
};

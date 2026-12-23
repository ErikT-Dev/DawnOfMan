import type { PlayerIcon } from "../shared/PlayerIcon";
import type { AccountId } from "./AccountId";

export type StoredAccount = {
  readonly id: AccountId;
  readonly username: string;
  readonly icon: PlayerIcon;
  readonly isRegistered: boolean;
  readonly roomId: string | null;
};

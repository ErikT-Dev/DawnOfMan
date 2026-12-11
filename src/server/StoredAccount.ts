import type { AccountId } from "./AccountId";

export type StoredAccount = {
  readonly id: AccountId;
  readonly username: string;
  readonly isRegistered: boolean;
  readonly roomId: string | null;
};

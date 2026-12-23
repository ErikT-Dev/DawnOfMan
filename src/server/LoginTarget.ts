import type { StoredAccount } from "./StoredAccount";

export type LoginTarget = {
  readonly account: StoredAccount;
  readonly passwordHash: string | null;
};

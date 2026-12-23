import type { SessionToken } from "../shared/SessionToken";
import type { StoredAccount } from "./StoredAccount";

export type StoredLogin = {
  readonly token: SessionToken;
  readonly tokenHash: string;
  readonly account: StoredAccount;
};

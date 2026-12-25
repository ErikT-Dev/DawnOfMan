import type { AccountId } from "../shared/AccountId";

export type ChatPlayer = {
  readonly id: number;
  readonly account: AccountId;
  readonly isHere: boolean;
};

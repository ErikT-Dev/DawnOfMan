import type { AccountId } from "./AccountId";

export type ChatPlayer = {
  readonly id: number;
  readonly account: AccountId;
  readonly isHere: boolean;
};

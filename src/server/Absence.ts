import type { AccountId } from "../shared/AccountId";

export type Absence = {
  readonly account: AccountId;
  readonly awayAt: number;
};

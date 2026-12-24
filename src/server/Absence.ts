import type { AccountId } from "./AccountId";

export type Absence = {
  readonly account: AccountId;
  readonly awayAt: number;
};

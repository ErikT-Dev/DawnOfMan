import type { AccountId } from "../shared/AccountId";

export type ClosedMatch = {
  readonly closedAt: number;
  readonly round: number;
  readonly points: ReadonlyArray<{ readonly account: AccountId; readonly points: number }>;
};

import type { AccountId } from "./AccountId";

export type ClosedMatch = {
  readonly closedAt: number;
  readonly round: number;
  readonly points: ReadonlyArray<{ readonly account: AccountId; readonly points: number }>;
};

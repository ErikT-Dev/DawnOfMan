import type { AccountId } from "../shared/AccountId";

export type RemovedPlayer = {
  readonly account: AccountId;
  readonly reason: "start_not_accepted" | "match_start_limit" | "daily_limit_reached";
};

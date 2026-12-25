import type { AccountId } from "../shared/AccountId";

export type CloseVote = {
  readonly caller: AccountId;
  readonly asked: ReadonlyArray<AccountId>;
  readonly accepted: ReadonlyArray<AccountId>;
  readonly endsAt: number;
};

import type { AccountId } from "../shared/AccountId";

export type RematchQuestion = {
  readonly endsAt: number;
  readonly accepted: ReadonlyArray<AccountId>;
  readonly isAcceptedByAll: boolean;
};

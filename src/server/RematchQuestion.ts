import type { AccountId } from "./AccountId";

export type RematchQuestion = {
  readonly endsAt: number;
  readonly accepted: ReadonlyArray<AccountId>;
  readonly isAcceptedByAll: boolean;
};

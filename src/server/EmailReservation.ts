import type { AccountId } from "../shared/AccountId";

export type EmailReservation = {
  readonly id: string;
  readonly accountId: AccountId;
  readonly email: string;
};

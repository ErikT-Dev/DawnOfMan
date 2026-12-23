import type { AccountId } from "./AccountId";

export type EmailReservation = {
  readonly id: string;
  readonly accountId: AccountId;
  readonly email: string;
};

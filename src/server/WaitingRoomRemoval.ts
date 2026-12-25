import type { AccountId } from "../shared/AccountId";

export type WaitingRoomRemoval =
  | { readonly kind: "away"; readonly at: number; readonly account: AccountId }
  | { readonly kind: "start_not_accepted"; readonly at: number };

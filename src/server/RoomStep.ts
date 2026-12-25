import type { AccountId } from "../shared/AccountId";

export type RoomStep =
  | { readonly kind: "settled"; readonly nextChangeAt: number | null }
  | { readonly kind: "changed"; readonly unanswering: ReadonlyArray<AccountId> };

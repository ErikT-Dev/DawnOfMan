import type { AccountId } from "./AccountId";

export type RoomStep =
  | { readonly kind: "settled"; readonly nextChangeAt: number | null }
  | { readonly kind: "changed"; readonly unanswering: ReadonlyArray<AccountId> };

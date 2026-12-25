import type { AccountId } from "../shared/AccountId";

export type HistoryPage =
  | { readonly kind: "match_history"; readonly player: AccountId }
  | { readonly kind: "match_record"; readonly recordId: string };

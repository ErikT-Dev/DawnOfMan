import type { PriceNeeded } from "./PriceNeeded";
import type { RefusalReason } from "./RefusalReason";

export type ActionCheck =
  | { readonly kind: "possible" }
  | { readonly kind: "refused"; readonly reason: RefusalReason }
  | { readonly kind: "unpaid"; readonly needs: PriceNeeded };

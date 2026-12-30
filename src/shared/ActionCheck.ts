import type { HexEffect } from "./HexEffect";
import type { RefusalReason } from "./RefusalReason";

export type ActionCheck =
  | { readonly kind: "possible" }
  | { readonly kind: "refused"; readonly reason: RefusalReason }
  | { readonly kind: "unpaid"; readonly needs: HexEffect };

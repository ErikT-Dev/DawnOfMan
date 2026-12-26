import type { HexKey } from "../shared/HexKey";

export type HexChoice =
  | { readonly kind: "pick"; readonly at: HexKey }
  | { readonly kind: "select"; readonly at: HexKey | null }
  | { readonly kind: "let_go" };

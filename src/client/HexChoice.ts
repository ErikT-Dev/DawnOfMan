import type { HexKey } from "../shared/HexKey";
import type { MoveIntent } from "../shared/MoveIntent";

export type HexChoice =
  | { readonly kind: "select"; readonly at: HexKey }
  | { readonly kind: "move"; readonly intent: MoveIntent }
  | { readonly kind: "clear" }
  | { readonly kind: "none" };

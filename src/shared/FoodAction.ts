import type { HexKey } from "./HexKey";
import type { SpiritGuidance } from "./SpiritGuidance";

export type FoodAction =
  | { readonly type: "scout" }
  | { readonly type: "forage"; readonly at: HexKey }
  | { readonly type: "receive_spirit_guidance"; readonly number: SpiritGuidance }
  | { readonly type: "use_ability"; readonly tech: string };

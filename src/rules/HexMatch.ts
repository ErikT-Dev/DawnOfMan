import type { ExtraType } from "../shared/ExtraType";
import type { ForageType } from "../shared/ForageType";
import type { LandType } from "../shared/LandType";

export type HexMatch =
  | { readonly kind: "forage"; readonly forage: ForageType }
  | { readonly kind: "type"; readonly type: ExtraType | LandType }
  | { readonly kind: "waterbody_food" }
  | { readonly kind: "settlement" }
  | { readonly kind: "home_terrain" };

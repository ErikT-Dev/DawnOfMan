import type { HexMatch } from "./HexMatch";

export type PastTrigger =
  | {
      readonly kind: "human_moved";
      readonly direction: "to" | "from" | "from or to" | "into";
      readonly hexes: HexMatch;
    }
  | { readonly kind: "warrior_moved_to_home_terrain" }
  | { readonly kind: "humans_moved"; readonly count: number }
  | { readonly kind: "humans_connected"; readonly count: number }
  | { readonly kind: "leader_connected_to_unit" }
  | { readonly kind: "leader_connected_to_settlement" }
  | { readonly kind: "hunted" };

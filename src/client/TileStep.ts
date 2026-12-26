import type { GameIntent } from "../shared/GameIntent";
import type { TileAction } from "./TileAction";

export type TileStep =
  | { readonly kind: "send"; readonly intent: GameIntent }
  | { readonly kind: "go_on"; readonly action: TileAction };

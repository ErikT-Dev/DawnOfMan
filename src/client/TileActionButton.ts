import type { TileAction } from "./TileAction";

export type TileActionButton =
  | { readonly name: string; readonly whyNot: null; readonly action: TileAction }
  | { readonly name: string; readonly whyNot: string; readonly action: null };

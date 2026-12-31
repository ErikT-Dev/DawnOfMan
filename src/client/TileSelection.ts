import type { HexKey } from "../shared/HexKey";

export type TileSelection =
  | { readonly kind: "tile"; readonly at: HexKey }
  | {
      readonly kind: "unit";
      readonly id: number;
      readonly couldAct: boolean;
      readonly line: ReadonlyArray<number>;
    };

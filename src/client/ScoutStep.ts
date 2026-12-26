import type { HexKey } from "../shared/HexKey";

export type ScoutStep = {
  readonly kind: "first_hex" | "next_hex" | "move_onto";
  readonly unit: HexKey;
  readonly opened: ReadonlyArray<HexKey>;
  readonly hexes: ReadonlyArray<HexKey>;
};

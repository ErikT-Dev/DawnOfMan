import type { HexKey } from "../shared/HexKey";

export type ScoutStep = {
  readonly kind: "first_hex" | "second_hex" | "move_onto";
  readonly hexes: ReadonlyArray<HexKey>;
};

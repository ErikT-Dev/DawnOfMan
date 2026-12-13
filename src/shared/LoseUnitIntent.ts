import type { HexKey } from "./HexKey";

export type LoseUnitIntent = {
  readonly type: "lose_unit";
  readonly at: HexKey;
};

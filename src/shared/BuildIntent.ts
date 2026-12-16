import type { HexKey } from "./HexKey";

export type BuildIntent = {
  readonly type: "build";
  readonly at: HexKey;
  readonly helper: HexKey;
};

import type { HexKey } from "./HexKey";

export type UncoverIntent = {
  readonly type: "uncover";
  readonly at: HexKey;
};

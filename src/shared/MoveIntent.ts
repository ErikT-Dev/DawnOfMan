import type { HexKey } from "./HexKey";

export type MoveIntent = {
  readonly type: "move";
  readonly from: HexKey;
  readonly to: HexKey;
};

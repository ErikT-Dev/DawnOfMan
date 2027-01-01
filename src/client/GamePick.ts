import type { HexKey } from "../shared/HexKey";

export type GamePick = {
  readonly at: HexKey;
  readonly version: number;
};

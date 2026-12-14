import type { HexKey } from "./HexKey";

export type ExhaustIntent = {
  readonly type: "exhaust";
  readonly at: HexKey;
};

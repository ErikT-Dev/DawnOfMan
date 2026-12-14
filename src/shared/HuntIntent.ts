import type { HexKey } from "./HexKey";

export type HuntIntent = {
  readonly type: "hunt";
  readonly at: HexKey;
};

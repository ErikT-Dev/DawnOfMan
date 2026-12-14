import type { HexKey } from "./HexKey";

export type RecoverIntent = {
  readonly type: "recover";
  readonly at: HexKey;
};

import type { HexKey } from "./HexKey";
import type { Resource } from "./Resource";

export type ForageIntent = {
  readonly type: "forage";
  readonly at: HexKey;
  readonly makeRoom?: Resource;
  readonly choice?: string;
};

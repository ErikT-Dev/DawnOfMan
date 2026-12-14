import type { HexKey } from "./HexKey";

export type CreateIntent = {
  readonly type: "create";
  readonly parents: readonly [HexKey, HexKey];
  readonly at: HexKey;
};

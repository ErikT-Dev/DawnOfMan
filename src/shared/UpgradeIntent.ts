import type { HexKey } from "./HexKey";

export type UpgradeIntent = {
  readonly type: "upgrade";
  readonly at: HexKey;
  readonly helper: HexKey;
};

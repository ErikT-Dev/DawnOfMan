import type { HexKey } from "./HexKey";

export type EscapeIntent = {
  readonly type: "escape";
  readonly path: ReadonlyArray<HexKey>;
};

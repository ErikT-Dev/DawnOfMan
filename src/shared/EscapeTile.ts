import type { HexKey } from "./HexKey";

export type EscapeTile = {
  readonly at: HexKey;
  readonly path: ReadonlyArray<HexKey>;
};

import type { HexKey } from "./HexKey";

export type ScoutIntent = {
  readonly type: "scout";
  readonly unit: HexKey;
  readonly reveal: ReadonlyArray<HexKey>;
  readonly moveTo?: HexKey;
};

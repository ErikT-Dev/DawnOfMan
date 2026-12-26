import type { HexKey } from "../shared/HexKey";

export type Scouting = {
  readonly unit: HexKey;
  readonly opened: ReadonlyArray<HexKey>;
};

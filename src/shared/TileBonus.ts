import type { ForagingLearning } from "./ForagingLearning";
import type { HexKey } from "./HexKey";

export type TileBonus = ForagingLearning & {
  readonly at: ReadonlyArray<HexKey>;
};

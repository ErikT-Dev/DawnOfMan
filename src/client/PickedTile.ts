import type { HexKey } from "../shared/HexKey";

export type PickedTile = {
  readonly choiceId: string;
  readonly at: HexKey;
};

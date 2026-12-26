import type { HexKey } from "../shared/HexKey";

export type LabelledTile = {
  readonly at: HexKey;
  readonly label: string;
};

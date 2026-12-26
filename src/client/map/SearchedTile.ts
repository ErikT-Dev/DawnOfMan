import type { HexKey } from "../../shared/HexKey";

export type SearchedTile = {
  readonly at: HexKey;
  readonly isFound: boolean;
};

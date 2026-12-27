import type { TileCover } from "./TileCover";

export type PlaceUnderTribes = TileCover & {
  readonly isChatOpen: boolean;
  readonly isFindKeptOpen: boolean;
  readonly isFindOverTile: boolean;
  readonly openFind: () => void;
  readonly keepFindClosed: () => void;
};

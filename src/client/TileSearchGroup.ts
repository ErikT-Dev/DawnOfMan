import type { TileSearchName } from "./TileSearchName";

export type TileSearchGroup = {
  readonly title: string;
  readonly names: ReadonlyArray<TileSearchName>;
};

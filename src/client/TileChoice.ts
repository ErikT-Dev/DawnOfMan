import type { TileToChoose } from "./TileToChoose";

export type TileChoice = {
  readonly id: string;
  readonly sentence: string;
  readonly tiles: ReadonlyArray<TileToChoose>;
};

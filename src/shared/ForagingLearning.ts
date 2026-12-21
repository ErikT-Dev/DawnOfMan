import type { HexEffect } from "./HexEffect";

export type ForagingLearning = {
  readonly hexes: string;
  readonly connectedTo: string | null;
  readonly gain: HexEffect;
  readonly from: ReadonlyArray<string>;
};

import type { HexEffect } from "../shared/HexEffect";
import type { HexMatch } from "./HexMatch";

export type ForageBonusLine = {
  readonly hexes: HexMatch;
  readonly connectedTo: HexMatch | null;
  readonly gain: HexEffect;
  readonly from: ReadonlyArray<string>;
};

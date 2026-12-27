import type { HexKey } from "../shared/HexKey";
import type { ScoutingStep } from "./ScoutingStep";
import type { TileChoice } from "./TileChoice";

export type ScoutingChoice = {
  readonly unit: HexKey;
  readonly steps: ReadonlyArray<ScoutingStep>;
  readonly choice: TileChoice;
  readonly canCancel: boolean;
};

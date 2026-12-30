import type { HexKey } from "../shared/HexKey";
import type { ActingUnit } from "./ActingUnit";
import type { GameState } from "./GameState";

export type UnitInMatch = ActingUnit & {
  readonly state: GameState;
  readonly discovered: ReadonlyArray<HexKey>;
};

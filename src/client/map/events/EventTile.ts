import type { HexKey } from "../../../shared/HexKey";

export type EventTile = {
  readonly at: HexKey;
  readonly isOccupied: boolean;
  readonly isExhausted: boolean;
  readonly clearRim: number;
};

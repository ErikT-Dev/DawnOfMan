import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";

export type PieceOfTribe = {
  readonly seat: Seat;
  readonly place: readonly [number, number];
  readonly onChoose: ((at: HexKey) => void) | null;
};

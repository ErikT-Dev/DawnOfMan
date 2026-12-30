import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import type { MapPaintings } from "./paintings/MapPaintings";

export type PieceOfTribe = {
  readonly seat: Seat;
  readonly place: readonly [number, number];
  readonly paintings: MapPaintings | null;
  readonly onChoose: ((at: HexKey) => void) | null;
};

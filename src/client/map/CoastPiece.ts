import type { HexKey } from "../../shared/HexKey";
import type { CoastLayer } from "./CoastLayer";
import type { TileSide } from "./TileSide";

export type CoastPiece = {
  readonly at: HexKey;
  readonly side: TileSide;
  readonly layer: CoastLayer;
  readonly painting: string;
};

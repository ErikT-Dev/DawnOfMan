import type { HexKey } from "../../shared/HexKey";

export type CoastPiece = {
  readonly at: HexKey;
  readonly towards: HexKey;
  readonly model: string;
};

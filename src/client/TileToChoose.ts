import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";

export type TileToChoose = {
  readonly at: HexKey;
  readonly label: string;
  readonly action: string;
  readonly intent: GameIntent;
};

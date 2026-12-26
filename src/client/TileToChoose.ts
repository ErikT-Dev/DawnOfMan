import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";

export type TileToChoose = {
  readonly at: HexKey;
  readonly label: string;
  readonly action: string | null;
  readonly tone: "gold" | "pale";
  readonly intent: GameIntent;
};

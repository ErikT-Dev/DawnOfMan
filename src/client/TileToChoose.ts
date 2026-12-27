import type { HexKey } from "../shared/HexKey";
import type { TileStep } from "./TileStep";

export type TileToChoose = {
  readonly at: HexKey;
  readonly label: string;
  readonly action: string | null;
  readonly tone: "gold" | "pale";
  readonly step: TileStep;
};

import type { HexKey } from "../shared/HexKey";
import type { TileChoice } from "./TileChoice";
import type { TileToChoose } from "./TileToChoose";

export type TileChoosing = {
  readonly choice: TileChoice | null;
  readonly isByGame: boolean;
  readonly picked: TileToChoose | null;
  readonly pick: (at: HexKey) => void;
  readonly take: () => void;
  readonly letGo: () => void;
};

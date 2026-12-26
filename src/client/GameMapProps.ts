import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TileChoosing } from "./TileChoosing";

export type GameMapProps = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly selectedHexPicture: HTMLCanvasElement | null;
  readonly scoutingUnit: HexKey | null;
  readonly tileChoosing: TileChoosing;
  readonly onChooseHex: (at: HexKey) => void;
};

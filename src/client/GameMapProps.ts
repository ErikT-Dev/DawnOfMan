import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TileChoosing } from "./TileChoosing";
import type { TilesInView } from "./TilesInView";

export type GameMapProps = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly pointed: HexKey | null;
  readonly foundTiles: ReadonlyArray<HexKey> | null;
  readonly selectedHexPicture: HTMLCanvasElement | null;
  readonly tilesInView: TilesInView | null;
  readonly tileChoosing: TileChoosing;
  readonly onChooseHex: (at: HexKey) => void;
};

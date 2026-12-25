import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";

export type GameMapProps = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly selectedHexPicture: HTMLCanvasElement | null;
  readonly onChooseHex: (at: HexKey) => void;
};

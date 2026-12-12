import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";

export type GameMapProps = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly onChooseHex: (at: HexKey) => void;
};

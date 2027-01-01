import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { ScoutingChoice } from "./ScoutingChoice";
import type { TileAction } from "./TileAction";
import type { TileChoosing } from "./TileChoosing";
import type { TileList } from "./TileList";
import type { TilesInView } from "./TilesInView";
import type { UnitMapActions } from "./UnitMapActions";

export type GameChoices = {
  readonly selected: HexKey | null;
  readonly scouting: ScoutingChoice | null;
  readonly isChoosingForAction: boolean;
  readonly tileChoosing: TileChoosing;
  readonly mapActions: UnitMapActions;
  readonly tilesInView: TilesInView | null;
  readonly chooseHex: (at: HexKey) => void;
  readonly pointed: HexKey | null;
  readonly tileList: TileList;
  readonly send: (intent: GameIntent) => void;
  readonly startScout: () => void;
  readonly cancelScout: () => void;
  readonly chooseTileFor: (action: TileAction | null) => void;
};

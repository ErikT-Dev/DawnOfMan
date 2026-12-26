import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { ScoutStep } from "./ScoutStep";
import type { TileChoosing } from "./TileChoosing";

export type GameChoices = {
  readonly selected: HexKey | null;
  readonly scoutStep: ScoutStep | null;
  readonly tileChoosing: TileChoosing;
  readonly chooseHex: (at: HexKey) => void;
  readonly selectHex: (at: HexKey) => void;
  readonly send: (intent: GameIntent) => void;
  readonly startScout: () => void;
  readonly stayAfterScout: () => void;
  readonly cancelScout: () => void;
};

import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { ScoutStep } from "./ScoutStep";

export type GameChoices = {
  readonly selected: HexKey | null;
  readonly scoutStep: ScoutStep | null;
  readonly chooseHex: (at: HexKey) => void;
  readonly send: (intent: GameIntent) => void;
  readonly startScout: () => void;
  readonly stayAfterScout: () => void;
  readonly cancelScout: () => void;
};

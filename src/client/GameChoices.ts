import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { ScoutPlan } from "./ScoutPlan";

export type GameChoices = {
  readonly selected: HexKey | null;
  readonly scoutPlan: ScoutPlan | null;
  readonly chooseHex: (at: HexKey) => void;
  readonly send: (intent: GameIntent) => void;
  readonly startScout: () => void;
  readonly stayAfterScout: () => void;
  readonly cancelScout: () => void;
};

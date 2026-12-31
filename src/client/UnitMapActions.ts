import type { ForageIntent } from "../shared/ForageIntent";
import type { HexKey } from "../shared/HexKey";
import type { UnitMapButton } from "./UnitMapButton";

export type UnitMapActions = {
  readonly buttons: ReadonlyArray<UnitMapButton>;
  readonly take: (button: UnitMapButton) => void;
  readonly foragingAsked: HexKey | null;
  readonly forage: (intent: ForageIntent) => void;
  readonly cancelForaging: () => void;
};

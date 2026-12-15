import type { HexKey } from "../shared/HexKey";
import type { Seat } from "../shared/Seat";
import { escapeTechsOf } from "./escapeTechsOf";
import { gainWhatFits } from "./gainWhatFits";
import type { GameState } from "./GameState";
import { updateTribe } from "./updateTribe";

export function escapeUnitTo(state: GameState, seat: Seat, at: HexKey, escapedTo: HexKey): GameState {
  return updateTribe(state, seat, (tribe) =>
    gainWhatFits(
      {
        ...tribe,
        units: tribe.units.map((unit) =>
          unit.at === at ? { ...unit, at: escapedTo, isTapped: true } : unit,
        ),
      },
      escapeTechsOf(tribe).gains,
    ),
  );
}

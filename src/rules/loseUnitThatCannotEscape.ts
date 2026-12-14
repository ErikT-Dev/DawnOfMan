import type { HexKey } from "../shared/HexKey";
import type { Seat } from "../shared/Seat";
import { gainHealth } from "./gainHealth";
import type { GameState } from "./GameState";
import { LOST_UNIT_HEALTH_GAIN } from "./LOST_UNIT_HEALTH_GAIN";
import { updateTribe } from "./updateTribe";

export function loseUnitThatCannotEscape(state: GameState, seat: Seat, at: HexKey): GameState {
  return updateTribe(state, seat, (tribe) =>
    gainHealth(
      { ...tribe, units: tribe.units.filter((unit) => unit.at !== at) },
      LOST_UNIT_HEALTH_GAIN,
    ),
  );
}

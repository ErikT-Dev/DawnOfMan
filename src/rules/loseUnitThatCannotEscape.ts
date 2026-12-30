import type { HexKey } from "../shared/HexKey";
import type { Seat } from "../shared/Seat";
import { gainHealth } from "./gainHealth";
import type { GameState } from "./GameState";
import { LOST_UNIT_HEALTH_GAIN } from "./LOST_UNIT_HEALTH_GAIN";
import { updateTribe } from "./updateTribe";
import { withoutPiece } from "./withoutPiece";

export function loseUnitThatCannotEscape(state: GameState, seat: Seat, at: HexKey): GameState {
  return updateTribe(state, seat, (tribe) =>
    gainHealth(
      withoutPiece(tribe, tribe.units.find((unit) => unit.at === at)?.id),
      LOST_UNIT_HEALTH_GAIN,
    ),
  );
}

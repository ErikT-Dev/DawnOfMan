import type { GameState } from "../rules/GameState";
import { NO_DAY_ACTIONS } from "./NO_DAY_ACTIONS";
import type { RoomMatch } from "./RoomMatch";
import type { RoomSeat } from "./RoomSeat";

const FIRST_STATE_VERSION = 1;

export function createRoomMatch(state: GameState, seats: ReadonlyArray<RoomSeat>): RoomMatch {
  return {
    state,
    players: seats.map(({ seat, account }) => ({
      seat,
      account,
      stateVersion: FIRST_STATE_VERSION,
    })),
    actionLog: [],
    rejectedActions: [],
    awaySeats: [],
    dayActions: NO_DAY_ACTIONS,
  };
}

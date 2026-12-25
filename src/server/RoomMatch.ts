import type { DayActions } from "./DayActions";
import type { GameState } from "../rules/GameState";
import type { Seat } from "../shared/Seat";
import type { LoggedAction } from "./LoggedAction";
import type { RejectedAction } from "./RejectedAction";
import type { RoomPlayer } from "./RoomPlayer";

export type RoomMatch = {
  readonly state: GameState;
  readonly players: ReadonlyArray<RoomPlayer>;
  readonly actionLog: ReadonlyArray<LoggedAction>;
  readonly rejectedActions: ReadonlyArray<RejectedAction>;
  readonly awaySeats: ReadonlyArray<Seat>;
  readonly dayActions: DayActions;
};

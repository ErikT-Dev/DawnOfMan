import type { GameState } from "../rules/GameState";
import { viewFor } from "../rules/viewFor";
import type { Seat } from "../shared/Seat";
import { acceptedMessage } from "./acceptedMessage";
import type { LoggedAction } from "./LoggedAction";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";
import { viewMessageFor } from "./viewMessageFor";

function isViewChanged(before: GameState, after: GameState, seat: Seat): boolean {
  return JSON.stringify(viewFor(before, seat, 0)) !== JSON.stringify(viewFor(after, seat, 0));
}

export function acceptAction(
  room: RoomMatch,
  logged: LoggedAction,
  state: GameState,
): RoomMessageOutcome {
  const seatsSeeingChange = room.players
    .map((player) => player.seat)
    .filter((seat) => seat === logged.action.by || isViewChanged(room.state, state, seat));
  const players = room.players.map((player) =>
    seatsSeeingChange.includes(player.seat)
      ? { ...player, stateVersion: player.stateVersion + 1 }
      : player,
  );
  return {
    room: { ...room, state, players, actionLog: [...room.actionLog, logged] },
    reply: acceptedMessage(logged.actionId),
    views: players
      .filter((player) => seatsSeeingChange.includes(player.seat))
      .map((player) => ({ seat: player.seat, message: viewMessageFor(state, player) })),
    accepted: logged,
  };
}

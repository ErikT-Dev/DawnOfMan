import type { GameState } from "../rules/GameState";
import type { SharedView } from "../rules/SharedView";
import { sharedViewOf } from "../rules/sharedViewOf";
import { viewFor } from "../rules/viewFor";
import type { Seat } from "../shared/Seat";
import { acceptedMessage } from "./acceptedMessage";
import type { LoggedAction } from "./LoggedAction";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";
import { viewMessageFor } from "./viewMessageFor";

type StateWithView = { readonly state: GameState; readonly shared: SharedView };

function withSharedView(state: GameState, awaySeats: ReadonlyArray<Seat>): StateWithView {
  return { state, shared: sharedViewOf(state, awaySeats) };
}

function isViewChanged(before: StateWithView, after: StateWithView, seat: Seat): boolean {
  return (
    JSON.stringify(viewFor(before.state, seat, 0, before.shared)) !==
    JSON.stringify(viewFor(after.state, seat, 0, after.shared))
  );
}

export function acceptAction(
  room: RoomMatch,
  logged: LoggedAction,
  state: GameState,
): RoomMessageOutcome {
  const before = withSharedView(room.state, room.awaySeats);
  const after = withSharedView(state, room.awaySeats);
  const isSharedViewChanged = JSON.stringify(before.shared) !== JSON.stringify(after.shared);
  const seatsSeeingChange = room.players
    .map((player) => player.seat)
    .filter(
      (seat) =>
        seat === logged.action.by || isSharedViewChanged || isViewChanged(before, after, seat),
    );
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
      .map((player) => ({
        seat: player.seat,
        message: viewMessageFor(state, player, logged.action.receivedAt, after.shared),
      })),
    accepted: logged,
  };
}

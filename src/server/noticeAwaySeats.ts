import { sharedViewOf } from "../rules/sharedViewOf";
import type { Seat } from "../shared/Seat";
import type { RoomMatch } from "./RoomMatch";
import type { ViewDelivery } from "./ViewDelivery";
import { viewMessageFor } from "./viewMessageFor";

function isSameSeatList(first: ReadonlyArray<Seat>, second: ReadonlyArray<Seat>): boolean {
  return (
    first.length === second.length &&
    first.every((seat) => second.includes(seat)) &&
    second.every((seat) => first.includes(seat))
  );
}

export function noticeAwaySeats(
  room: RoomMatch,
  awaySeats: ReadonlyArray<Seat>,
  serverTime: number,
): { readonly room: RoomMatch; readonly views: ReadonlyArray<ViewDelivery> } {
  if (isSameSeatList(room.awaySeats, awaySeats)) {
    return { room, views: [] };
  }
  const noticed = { ...room, awaySeats: [...awaySeats] };
  const shared = sharedViewOf(noticed.state, noticed.awaySeats);
  return {
    room: noticed,
    views: noticed.players.map((player) => ({
      seat: player.seat,
      message: viewMessageFor(noticed.state, player, serverTime, shared),
    })),
  };
}

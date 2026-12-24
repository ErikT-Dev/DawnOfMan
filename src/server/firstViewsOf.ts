import { sharedViewOf } from "../rules/sharedViewOf";
import type { RoomMatch } from "./RoomMatch";
import type { ViewDelivery } from "./ViewDelivery";
import { viewMessageFor } from "./viewMessageFor";

export function firstViewsOf(
  { state, players, awaySeats }: RoomMatch,
  now: number,
): ReadonlyArray<ViewDelivery> {
  const shared = sharedViewOf(state, awaySeats);
  return players
    .filter(({ seat }) => !awaySeats.includes(seat))
    .map((player) => ({
      seat: player.seat,
      message: viewMessageFor(state, player, now, shared),
    }));
}

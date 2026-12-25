import type { Seat } from "../shared/Seat";
import { connectedAccountsOf } from "./connectedAccountsOf";
import { isBot } from "./isBot";
import { playersStillIn } from "./playersStillIn";
import type { RoomMatch } from "./RoomMatch";

export function awaySeatsOf(
  room: Pick<RoomMatch, "players" | "state">,
  connections: ReadonlyArray<WebSocket>,
  closing: WebSocket | null = null,
): ReadonlyArray<Seat> {
  const connected = connectedAccountsOf(connections, closing);
  return playersStillIn(room)
    .filter(({ account }) => !isBot(account) && !connected.includes(account))
    .map(({ seat }) => seat);
}

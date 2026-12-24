import type { Seat } from "../shared/Seat";
import { connectedAccountsOf } from "./connectedAccountsOf";
import { isBot } from "./isBot";
import type { RoomPlayer } from "./RoomPlayer";

export function awaySeatsOf(
  players: ReadonlyArray<RoomPlayer>,
  connections: ReadonlyArray<WebSocket>,
  closing: WebSocket | null = null,
): ReadonlyArray<Seat> {
  const connected = connectedAccountsOf(connections, closing);
  return players
    .filter(({ account }) => !isBot(account) && !connected.includes(account))
    .map(({ seat }) => seat);
}

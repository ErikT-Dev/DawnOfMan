import type { Seat } from "../shared/Seat";

export function playerName(players: ReadonlyArray<string>, seat: Seat): string {
  return players[seat - 1] ?? `Player ${seat}`;
}

import type { Seat } from "../shared/Seat";
import { playerName } from "./playerName";

function winnerName(players: ReadonlyArray<string>, seat: Seat, ownSeat: Seat): string {
  const name = playerName(players, seat);
  return seat === ownSeat ? `${name} (you)` : name;
}

export function winnersText(
  winners: ReadonlyArray<Seat>,
  players: ReadonlyArray<string>,
  ownSeat: Seat,
): string {
  const names = winners.map((seat) => winnerName(players, seat, ownSeat));
  const last = names.at(-1) ?? "";
  return names.length === 1
    ? `The winner is ${last}.`
    : `The winners are ${names.slice(0, -1).join(", ")} and ${last}, who share the win.`;
}

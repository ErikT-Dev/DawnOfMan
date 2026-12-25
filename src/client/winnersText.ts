import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import { playerName } from "./playerName";

type EndedMatch = Pick<PlayerView, "seat" | "tribes"> & {
  readonly winners: ReadonlyArray<Seat>;
};

export function winnersText(
  { winners, tribes, seat: ownSeat }: EndedMatch,
  players: ReadonlyArray<string>,
): string {
  const names = winners.map((seat) => {
    const name = playerName(players, seat);
    return seat === ownSeat ? `${name} (you)` : name;
  });
  const last = names.at(-1);
  if (last === undefined) {
    return "Every player left the match, so nobody won it.";
  }
  if (names.length > 1) {
    return `The winners are ${names.slice(0, -1).join(", ")} and ${last}, who share the win.`;
  }
  const isLastOneLeft = tribes.every(({ seat, hasLeft }) => hasLeft || winners.includes(seat));
  return isLastOneLeft
    ? `The winner is ${last}: every other player left the match.`
    : `The winner is ${last}.`;
}

import type { PlayerView } from "../shared/PlayerView";

export function isOwnTurn({ turn, seat, winners }: PlayerView): boolean {
  return turn === seat && winners === null;
}

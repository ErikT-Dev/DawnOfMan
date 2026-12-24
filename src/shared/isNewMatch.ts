import type { PlayerView } from "./PlayerView";

export function isNewMatch(previous: PlayerView | null, next: PlayerView): boolean {
  return previous !== null && previous.winners !== null && next.winners === null;
}

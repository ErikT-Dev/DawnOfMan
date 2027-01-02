import type { PlayerView } from "../shared/PlayerView";

export function ownIdeas({ seat, tribes }: PlayerView): number {
  return tribes.find((tribe) => tribe.seat === seat)?.resources.Idea ?? 0;
}

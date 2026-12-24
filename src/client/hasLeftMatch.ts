import type { PlayerView } from "../shared/PlayerView";

export function hasLeftMatch({ seat, tribes }: Pick<PlayerView, "seat" | "tribes">): boolean {
  return tribes.some((tribe) => tribe.seat === seat && tribe.hasLeft);
}

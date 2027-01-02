import type { GameStoreState } from "./GameStoreState";

export function isAnswerAwaited({
  pending,
  isViewAwaited,
}: Pick<GameStoreState, "pending" | "isViewAwaited">): boolean {
  return pending.length > 0 || isViewAwaited;
}

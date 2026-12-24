import type { StoredRoom } from "./StoredRoom";

export function isContinuing({ state, closedAt }: StoredRoom): boolean {
  return state === "waiting" && closedAt !== null;
}

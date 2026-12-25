import type { StoredRoom } from "./StoredRoom";

export function isReadyToAsk({ players, size, askedAt, isHeldBack }: StoredRoom): boolean {
  return players.length >= size && askedAt === null && !isHeldBack;
}

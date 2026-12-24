import { findRoom } from "./findRoom";
import type { StoredAccount } from "./StoredAccount";
import type { StoredRoom } from "./StoredRoom";

export async function findOwnRoom(
  db: D1Database,
  { roomId }: StoredAccount,
  code: string,
): Promise<StoredRoom | null> {
  const room = roomId === null ? null : await findRoom(db, { id: roomId });
  return room?.code === code ? room : null;
}

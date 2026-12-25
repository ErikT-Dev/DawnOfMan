import type { AccountId } from "../shared/AccountId";
import { hasUnfinishedMatch } from "./hasUnfinishedMatch";
import { isContinuing } from "./isContinuing";
import type { StoredRoom } from "./StoredRoom";

export async function isSavedGameOf(
  db: D1Database,
  account: AccountId,
  room: StoredRoom,
): Promise<boolean> {
  return (
    (room.state === "saved" || isContinuing(room)) &&
    (await hasUnfinishedMatch(db, account, room.id))
  );
}

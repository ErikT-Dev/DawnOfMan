import type { AccountId } from "../shared/AccountId";
import type { AccountSet } from "./AccountSet";

export function playerInRoom(account: AccountId, room: string): AccountSet {
  return {
    query: "SELECT id FROM accounts WHERE id = ?1 ->> 'account' AND room_id = ?1 ->> 'room'",
    value: JSON.stringify({ account, room }),
  };
}

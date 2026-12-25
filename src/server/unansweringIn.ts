import { accountsIn } from "./accountsIn";
import type { RemovedPlayer } from "./RemovedPlayer";
import type { StoredRoom } from "./StoredRoom";

export function unansweringIn(room: StoredRoom): ReadonlyArray<RemovedPlayer> {
  return accountsIn(room)
    .filter((account) => !room.accepted.includes(account))
    .map((account) => ({ account, reason: "start_not_accepted" }));
}

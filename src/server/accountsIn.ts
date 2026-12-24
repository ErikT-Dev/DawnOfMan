import type { AccountId } from "./AccountId";
import type { StoredRoom } from "./StoredRoom";

export function accountsIn({ players }: Pick<StoredRoom, "players">): ReadonlyArray<AccountId> {
  return players.map(({ account }) => account);
}

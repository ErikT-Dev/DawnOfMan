import { chatTextsIn } from "./chatTextsIn.ts";
import type { RoomConnection } from "./RoomConnection.ts";
import type { SiteAccount } from "./SiteAccount.ts";

export function withoutConnection(account: SiteAccount, connection: RoomConnection): SiteAccount {
  const received = connection.messages().slice(account.deliveredFrom);
  return {
    ...account,
    connection: null,
    deliveredFrom: 0,
    delivered: [...account.delivered, ...chatTextsIn(received)],
  };
}

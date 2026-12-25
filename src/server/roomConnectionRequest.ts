import type { SessionToken } from "../shared/SessionToken";
import type { AccountId } from "../shared/AccountId";
import { ROOM_CONNECTION_HEADERS } from "./ROOM_CONNECTION_HEADERS";

export function roomConnectionRequest(account: AccountId, token: SessionToken): Request {
  return new Request("https://room.internal/connect", {
    headers: {
      Upgrade: "websocket",
      [ROOM_CONNECTION_HEADERS.account]: account,
      [ROOM_CONNECTION_HEADERS.token]: token,
    },
  });
}

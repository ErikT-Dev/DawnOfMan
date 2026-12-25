import { LEFT_ROOM_CODE } from "../shared/LEFT_ROOM_CODE";
import { MATCH_CLOSED_CODE } from "../shared/MATCH_CLOSED_CODE";
import { START_NOT_ACCEPTED_CODE } from "../shared/START_NOT_ACCEPTED_CODE";
import type { AccountId } from "../shared/AccountId";
import { accountsIn } from "./accountsIn";
import { attachmentOf } from "./attachmentOf";
import { isOpen } from "./isOpen";
import { rejectedMessage } from "./rejectedMessage";
import { sendMessage } from "./sendMessage";
import type { SettledRoom } from "./SettledRoom";

export function turnAwayOthers(
  connections: ReadonlyArray<WebSocket>,
  { room, hasMatchClosed, unanswering }: SettledRoom,
  newcomer: WebSocket | undefined,
  leavers: ReadonlyArray<AccountId>,
): void {
  const players = room === null ? [] : accountsIn(room);
  const savedFor = hasMatchClosed ? (room?.matchPlayers ?? []) : [];
  for (const connection of connections.filter(isOpen)) {
    const { account } = attachmentOf(connection);
    if (players.includes(account)) {
      continue;
    }
    if (!leavers.includes(account) && savedFor.some((player) => player.account === account)) {
      connection.close(MATCH_CLOSED_CODE, "match_closed");
      continue;
    }
    if (connection === newcomer) {
      sendMessage(connection, rejectedMessage(null, "not_in_room"));
    }
    if (unanswering.includes(account)) {
      connection.close(START_NOT_ACCEPTED_CODE, "start_not_accepted");
    } else {
      connection.close(LEFT_ROOM_CODE, "left_room");
    }
  }
}

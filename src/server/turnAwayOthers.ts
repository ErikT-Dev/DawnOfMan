import { LEFT_ROOM_CODE } from "../shared/LEFT_ROOM_CODE";
import { MATCH_CLOSED_CODE } from "../shared/MATCH_CLOSED_CODE";
import { MATCH_START_LIMIT_CODE } from "../shared/MATCH_START_LIMIT_CODE";
import { START_NOT_ACCEPTED_CODE } from "../shared/START_NOT_ACCEPTED_CODE";
import type { AccountId } from "../shared/AccountId";
import { accountsIn } from "./accountsIn";
import { attachmentOf } from "./attachmentOf";
import { DAILY_LIMIT_CODE } from "../shared/DAILY_LIMIT_CODE";
import { isOpen } from "./isOpen";
import { rejectedMessage } from "./rejectedMessage";
import { sendMessage } from "./sendMessage";
import type { RemovedPlayer } from "./RemovedPlayer";
import type { SettledRoom } from "./SettledRoom";

const REMOVAL_CODES: Readonly<Record<RemovedPlayer["reason"], number>> = {
  start_not_accepted: START_NOT_ACCEPTED_CODE,
  daily_limit_reached: DAILY_LIMIT_CODE,
  match_start_limit: MATCH_START_LIMIT_CODE,
};

export function turnAwayOthers(
  connections: ReadonlyArray<WebSocket>,
  { room, hasMatchClosed, removed }: SettledRoom,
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
    const removal = removed.find((player) => player.account === account);
    if (removal === undefined) {
      connection.close(LEFT_ROOM_CODE, "left_room");
    } else {
      connection.close(REMOVAL_CODES[removal.reason], removal.reason);
    }
  }
}

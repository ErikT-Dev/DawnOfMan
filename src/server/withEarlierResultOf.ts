import type { ActionId } from "../shared/ActionId";
import { parseClientMessage } from "../shared/parseClientMessage";
import type { AccountId } from "../shared/AccountId";
import { findLoggedAction } from "./findLoggedAction";
import type { RoomMatch } from "./RoomMatch";

export function withEarlierResultOf(
  sql: SqlStorage,
  room: RoomMatch,
  raw: string,
  account: AccountId,
): RoomMatch {
  const parsed = parseClientMessage(raw);
  const actionId: ActionId | null =
    parsed.ok && "actionId" in parsed.value ? parsed.value.actionId : null;
  const player = room.players.find((candidate) => candidate.account === account);
  if (actionId === null || player === undefined) {
    return room;
  }
  const isKnown = room.actionLog.some(
    ({ actionId: known, action }) => known === actionId && action.by === player.seat,
  );
  const earlier = isKnown ? null : findLoggedAction(sql, player.seat, actionId);
  return earlier === null ? room : { ...room, actionLog: [...room.actionLog, earlier] };
}

import * as v from "valibot";
import type { ChatHistoryMessage } from "../shared/ChatHistoryMessage";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { AccountId } from "../shared/AccountId";
import { readChatMessages } from "./readChatMessages";
import type { RoomSql } from "./RoomSql";

const MUTED_SCHEMA = v.array(v.object({ id: v.number() }));

const MUTED_PLAYERS = `SELECT player.id FROM chat_mutes
JOIN chat_players AS player ON player.account = chat_mutes.muted
WHERE chat_mutes.account = ? ORDER BY player.id`;

const SHOWN_TO_READER = `message.id > (SELECT joined_after FROM chat_players WHERE account = ?)
AND message.account NOT IN (SELECT muted FROM chat_mutes WHERE account = ?)`;

export function chatHistoryFor(sql: RoomSql, reader: AccountId): ChatHistoryMessage {
  const muted = v.parse(MUTED_SCHEMA, sql.exec(MUTED_PLAYERS, reader).toArray());
  return {
    type: "chat_history",
    protocolVersion: PROTOCOL_VERSION,
    messages: readChatMessages(sql, SHOWN_TO_READER, reader, reader),
    muted: muted.map(({ id }) => id),
  };
}

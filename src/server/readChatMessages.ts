import * as v from "valibot";
import { CHAT_MESSAGE_VIEW_SCHEMA } from "../shared/CHAT_MESSAGE_VIEW_SCHEMA";
import type { ChatMessageView } from "../shared/ChatMessageView";
import type { RoomSql } from "./RoomSql";

const MESSAGES_SCHEMA = v.array(CHAT_MESSAGE_VIEW_SCHEMA);

export function readChatMessages(
  sql: RoomSql,
  condition: string,
  ...values: ReadonlyArray<string | number>
): ReadonlyArray<ChatMessageView> {
  const rows = sql.exec(
    `SELECT message.id, sender.id AS "from", sender.account, sender.username, message.text,
message.sent_at AS sentAt FROM chat_messages AS message
JOIN chat_players AS sender ON sender.account = message.account
WHERE ${condition} ORDER BY message.id`,
    ...values,
  );
  return v.parse(MESSAGES_SCHEMA, rows.toArray());
}

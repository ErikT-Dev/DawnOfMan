import * as v from "valibot";
import type { ActionId } from "../shared/ActionId";
import type { ChatMessageView } from "../shared/ChatMessageView";
import type { ChatRefusal } from "../shared/ChatRefusal";
import type { ChatRefusedMessage } from "../shared/ChatRefusedMessage";
import type { ChatSentMessage } from "../shared/ChatSentMessage";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { AccountId } from "../shared/AccountId";
import { attachmentOf } from "./attachmentOf";
import { claimChatMessage } from "./claimChatMessage";
import { cleanChatText } from "./cleanChatText";
import { findChatTextRefusal } from "./findChatTextRefusal";
import { isOpen } from "./isOpen";
import { readChatMessages } from "./readChatMessages";
import type { RoomChat } from "./RoomChat";
import type { RoomSql } from "./RoomSql";
import { sendMessage } from "./sendMessage";

const MOST_MESSAGES_PER_PLAYER = 100;
const MS_BETWEEN_MESSAGES = 2000;

const SENT_SCHEMA = v.object({ count: v.number(), latestAt: v.nullable(v.number()) });
const READERS_SCHEMA = v.array(v.object({ account: v.string() }));

const OTHER_READERS = `SELECT account FROM chat_players WHERE is_here = 1 AND account <> ?1
AND account NOT IN (SELECT account FROM chat_mutes WHERE muted = ?1)`;

type Sender = { readonly account: AccountId; readonly isTestRoom: boolean };
type SentText = { readonly text: string; readonly actionId: ActionId };

function refusal(
  actionId: ActionId,
  reason: ChatRefusal,
  canSendAgainAfterMs: number | null = null,
): ChatRefusedMessage {
  return {
    type: "chat_refused",
    protocolVersion: PROTOCOL_VERSION,
    actionId,
    reason,
    canSendAgainAfterMs,
  };
}

function findRefusal(
  sql: RoomSql,
  sender: AccountId,
  { text, actionId }: SentText,
  now: number,
): ChatRefusedMessage | null {
  const textRefusal = findChatTextRefusal(text);
  if (textRefusal !== null) {
    return refusal(actionId, textRefusal);
  }
  const { count, latestAt } = v.parse(
    SENT_SCHEMA,
    sql
      .exec(
        "SELECT count(*) AS count, max(sent_at) AS latestAt FROM chat_messages WHERE account = ?",
        sender,
      )
      .one(),
  );
  if (count >= MOST_MESSAGES_PER_PLAYER) {
    return refusal(actionId, "chat_limit_reached");
  }
  const waitMs = latestAt === null ? 0 : latestAt + MS_BETWEEN_MESSAGES - now;
  return waitMs > 0 ? refusal(actionId, "chat_too_fast", waitMs) : null;
}

function findSent(sql: RoomSql, sender: AccountId, actionId: ActionId): ChatMessageView | null {
  const [message] = readChatMessages(
    sql,
    "message.account = ? AND message.action_id = ?",
    sender,
    actionId,
  );
  return message ?? null;
}

function deliver(
  { sql, connections }: RoomChat,
  sender: AccountId,
  message: ChatMessageView,
): void {
  const readers = v.parse(READERS_SCHEMA, sql.exec(OTHER_READERS, sender).toArray());
  for (const connection of connections().filter(isOpen)) {
    if (readers.some(({ account }) => account === attachmentOf(connection).account)) {
      sendMessage(connection, { type: "chat", protocolVersion: PROTOCOL_VERSION, message });
    }
  }
}

export async function sendChat(
  chat: RoomChat,
  { account: sender, isTestRoom }: Sender,
  { text, actionId }: SentText,
  now: number,
): Promise<ChatSentMessage | ChatRefusedMessage> {
  const { sql, db } = chat;
  const reply = { type: "chat_sent", protocolVersion: PROTOCOL_VERSION, actionId } as const;
  const earlier = findSent(sql, sender, actionId);
  if (earlier !== null) {
    return { ...reply, message: earlier };
  }
  const cleanText = cleanChatText(text);
  const refused = findRefusal(sql, sender, { text: cleanText, actionId }, now);
  if (refused !== null) {
    return refused;
  }
  if (!isTestRoom && !(await claimChatMessage(db, now))) {
    return refusal(actionId, "site_daily_cap");
  }
  sql.exec(
    "INSERT INTO chat_messages (account, action_id, text, sent_at) VALUES (?, ?, ?, ?)",
    sender,
    actionId,
    cleanText,
    now,
  );
  const message = findSent(sql, sender, actionId);
  if (message === null) {
    throw new Error("a chat message was not saved");
  }
  deliver(chat, sender, message);
  return { ...reply, message };
}

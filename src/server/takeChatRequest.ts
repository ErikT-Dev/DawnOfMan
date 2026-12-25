import type { ChatRequest } from "../shared/ChatRequest";
import type { ServerMessage } from "../shared/ServerMessage";
import { acceptedMessage } from "./acceptedMessage";
import type { AccountId } from "../shared/AccountId";
import { chatHistoryFor } from "./chatHistoryFor";
import { chatPlayersIn } from "./chatPlayersIn";
import { CREATE_CHAT_TABLES } from "./CREATE_CHAT_TABLES";
import { isBot } from "./isBot";
import { rejectedMessage } from "./rejectedMessage";
import type { RoomChat } from "./RoomChat";
import { sendChat } from "./sendChat";

export async function takeChatRequest(
  chat: RoomChat,
  account: AccountId,
  request: ChatRequest,
  now: number,
): Promise<ReadonlyArray<ServerMessage>> {
  const { sql } = chat;
  sql.exec(CREATE_CHAT_TABLES);
  const players = chatPlayersIn(sql);
  if (!players.some((player) => player.isHere && player.account === account)) {
    return [rejectedMessage(request.actionId, "not_in_room")];
  }
  if (request.type === "send_chat") {
    const isTestRoom = players.some((player) => isBot(player.account));
    return [await sendChat(chat, { account, isTestRoom }, request, now)];
  }
  const target = players.find(({ id }) => id === request.player);
  if (request.type === "unmute") {
    sql.exec(
      "DELETE FROM chat_mutes WHERE account = ? AND muted = ?",
      account,
      target?.account ?? "",
    );
  } else if (target === undefined || !target.isHere || target.account === account) {
    return [rejectedMessage(request.actionId, "cannot_mute")];
  } else {
    sql.exec(
      "INSERT OR IGNORE INTO chat_mutes (account, muted) VALUES (?, ?)",
      account,
      target.account,
    );
  }
  return [chatHistoryFor(sql, account), acceptedMessage(request.actionId)];
}

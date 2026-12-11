import type { AnswerStartIntent } from "../shared/AnswerStartIntent";
import type { SiteReply } from "../shared/SiteReply";
import { findRoom } from "./findRoom";
import { isAskingToStart } from "./isAskingToStart";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import { startMatchWhenAllAccepted } from "./startMatchWhenAllAccepted";
import type { StoredAccount } from "./StoredAccount";

const ACCEPT_START = `UPDATE rooms SET accepted = json_insert(accepted, '$[#]', ?1)
WHERE id = ?2 AND state = 'waiting' AND json_array_length(players) = size
AND NOT EXISTS (SELECT 1 FROM json_each(rooms.accepted) WHERE json_each.value = ?1)`;

export async function answerStart(
  env: Env,
  account: StoredAccount,
  intent: AnswerStartIntent,
): Promise<SiteReply> {
  const room = account.roomId === null ? null : await findRoom(env.DB, { id: account.roomId });
  if (room === null || !isAskingToStart(room)) {
    return rejectedMessage(null, "no_question_open");
  }
  if (intent.answer === "no") {
    return rejectedMessage(null, "unknown_action");
  }
  await env.DB.prepare(ACCEPT_START).bind(account.id, room.id).run();
  await startMatchWhenAllAccepted(env, room.id);
  return siteViewMessage(await siteViewOf(env.DB, account));
}

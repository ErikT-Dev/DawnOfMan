import type { AnswerStartIntent } from "../shared/AnswerStartIntent";
import type { SiteReply } from "../shared/SiteReply";
import { acceptStart } from "./acceptStart";
import { findAccount } from "./findAccount";
import { findRoom } from "./findRoom";
import { refreshRoom } from "./refreshRoom";
import { rejectedMessage } from "./rejectedMessage";
import { removeWithRejoinWait } from "./removeWithRejoinWait";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import { startQuestionEndsAt } from "./startQuestionEndsAt";
import type { StoredAccount } from "./StoredAccount";

export async function answerStart(
  env: Env,
  account: StoredAccount,
  { answer }: AnswerStartIntent,
): Promise<SiteReply> {
  const now = Date.now();
  const room = account.roomId === null ? null : await findRoom(env.DB, { id: account.roomId });
  if (room === null || startQuestionEndsAt(room, now) === null) {
    return rejectedMessage(null, "no_question_open");
  }
  const isAnswered =
    answer === "yes"
      ? await acceptStart(env, account.id, room.id, now)
      : await removeWithRejoinWait(env.DB, { roomId: room.id, now, declinedBy: account.id });
  await refreshRoom(env, room.id);
  const current = isAnswered ? await findAccount(env.DB, account.id) : null;
  return current === null
    ? rejectedMessage(null, "no_question_open")
    : siteViewMessage(await siteViewOf(env.DB, current));
}

import type { SiteReply } from "../shared/SiteReply";
import { answerStart } from "./answerStart";
import { continueGame } from "./continueGame";
import { createRoom } from "./createRoom";
import { joinRoom } from "./joinRoom";
import { leaveMatch } from "./leaveMatch";
import { leaveRoom } from "./leaveRoom";
import { passesHumanCheck } from "./passesHumanCheck";
import { rejectedMessage } from "./rejectedMessage";
import type { RoomIntent } from "./RoomIntent";
import { setRoomSize } from "./setRoomSize";
import type { StoredAccount } from "./StoredAccount";
import { takeCloseVote } from "./takeCloseVote";

export async function handleRoomIntent(
  env: Env,
  account: StoredAccount,
  intent: RoomIntent,
): Promise<SiteReply> {
  switch (intent.type) {
    case "create_room":
      return (await passesHumanCheck(env, intent.humanCheck))
        ? createRoom(env, account, intent)
        : rejectedMessage(null, "human_check_failed");
    case "join_room":
      return joinRoom(env, account, intent.code);
    case "leave_room":
      return leaveRoom(env, account, intent.code);
    case "set_room_size":
      return setRoomSize(env, account, intent);
    case "answer_start":
      return answerStart(env, account, intent);
    case "continue_game":
      return continueGame(env, account, intent.code);
    case "call_close_vote":
    case "answer_close_vote":
      return takeCloseVote(env, account, intent);
    case "leave_match":
      return leaveMatch(env, account, intent.code);
  }
}

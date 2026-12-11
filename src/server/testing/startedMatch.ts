import { makeGuestToken } from "./makeGuestToken";
import { roomOfReply } from "./roomOfReply";
import { sendAs } from "./sendAs";

export async function startedMatch(
  first: string,
  second: string,
): Promise<readonly [string, string]> {
  const [firstToken, secondToken] = await Promise.all([
    makeGuestToken(first),
    makeGuestToken(second),
  ]);
  const created = await sendAs(firstToken, "create_room", { isPublic: false, size: 2 });
  const { code } = roomOfReply(created.reply);
  await sendAs(secondToken, "join_room", { code });
  await sendAs(firstToken, "answer_start", { answer: "yes" });
  await sendAs(secondToken, "answer_start", { answer: "yes" });
  return [code, firstToken];
}

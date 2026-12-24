import { giveLastTurn } from "./giveLastTurn";
import { playersIn } from "./playersIn";
import { roomIdOf } from "./roomIdOf";
import { roomOfReply } from "./roomOfReply";
import { sendAs } from "./sendAs";
import { waitingRoom } from "./waitingRoom";

type LastTurn = {
  readonly id: string;
  readonly code: string;
  readonly names: readonly [string, string];
  readonly tokens: readonly [string, string];
};

export async function matchInItsLastTurn(first: string, second: string): Promise<LastTurn> {
  const [firstToken = "", secondToken = ""] = await waitingRoom(2, [first, second]);
  const { code } = roomOfReply((await sendAs(firstToken, "open_site")).reply);
  await sendAs(firstToken, "answer_start", { answer: "yes" });
  await sendAs(secondToken, "answer_start", { answer: "yes" });
  const id = await roomIdOf(code);
  await giveLastTurn(id);
  return (await playersIn(code))[0] === first
    ? { id, code, names: [first, second], tokens: [firstToken, secondToken] }
    : { id, code, names: [second, first], tokens: [secondToken, firstToken] };
}

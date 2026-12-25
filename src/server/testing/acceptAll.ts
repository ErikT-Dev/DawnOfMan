import { sendAs } from "./sendAs";

export async function acceptAll(tokens: ReadonlyArray<string>): Promise<void> {
  for (const token of tokens) {
    await sendAs(token, "answer_start", { answer: "yes" });
  }
}

import { parseServerMessage } from "../../src/shared/parseServerMessage.ts";

export function chatTextsIn(messages: ReadonlyArray<string>): ReadonlyArray<string> {
  return messages.flatMap((raw) => {
    const message = parseServerMessage(raw);
    return message.ok && message.value.type === "chat" ? [message.value.message.text] : [];
  });
}

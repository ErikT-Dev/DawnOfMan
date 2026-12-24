import { parseServerMessage } from "../../src/shared/parseServerMessage.ts";

export function isRoomViewIn(messages: ReadonlyArray<string>): boolean {
  return messages.some((raw) => {
    const message = parseServerMessage(raw);
    return message.ok && message.value.type === "room_view";
  });
}

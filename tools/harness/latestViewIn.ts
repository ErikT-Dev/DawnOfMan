import type { PlayerView } from "../../src/shared/PlayerView.ts";
import { parseServerMessage } from "../../src/shared/parseServerMessage.ts";

export function latestViewIn(messages: ReadonlyArray<string>): PlayerView | null {
  for (const raw of [...messages].reverse()) {
    const message = parseServerMessage(raw);
    if (message.ok && message.value.type === "view") {
      return message.value.view;
    }
  }
  return null;
}

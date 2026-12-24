import type { Page } from "@playwright/test";
import * as v from "valibot";
import type { ChatMessageView } from "../src/shared/ChatMessageView";
import { changeRoomMessages } from "./changeRoomMessages";

const HISTORY_SCHEMA = v.looseObject({ type: v.literal("chat_history") });

export async function showMadeUpChat(
  page: Page,
  messages: ReadonlyArray<ChatMessageView>,
): Promise<void> {
  await changeRoomMessages(page, (message) => {
    const parsed = v.safeParse(HISTORY_SCHEMA, message);
    return parsed.success ? { ...parsed.output, messages } : message;
  });
}

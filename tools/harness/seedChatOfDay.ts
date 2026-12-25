import type { TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";

const INSERT_CHAT_OF_DAY = "INSERT INTO chat_days (day_ends_at, messages) VALUES (?1, ?2)";

export async function seedChatOfDay(
  server: TestHarness,
  messages: number,
  dayEndsAt: number,
): Promise<void> {
  if (messages > 0) {
    await queryRows(server, INSERT_CHAT_OF_DAY, dayEndsAt, messages);
  }
}

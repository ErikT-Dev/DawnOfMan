import { endOfUtcDay } from "./endOfUtcDay";
import { SITE_CHAT_MESSAGES_PER_DAY } from "./SITE_CHAT_MESSAGES_PER_DAY";

const COUNT_MESSAGE = `INSERT INTO chat_days (day_ends_at, messages)
SELECT coalesce(max(day_ends_at), ?1), 1 FROM chat_days WHERE day_ends_at > ?2
HAVING coalesce(sum(messages), 0) < ?3
ON CONFLICT (day_ends_at) DO UPDATE SET messages = messages + 1`;

export async function claimChatMessage(db: D1Database, now: number): Promise<boolean> {
  const { meta } = await db
    .prepare(COUNT_MESSAGE)
    .bind(endOfUtcDay(now), now, SITE_CHAT_MESSAGES_PER_DAY)
    .run();
  return meta.changes > 0;
}

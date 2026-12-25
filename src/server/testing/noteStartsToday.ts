import { env } from "cloudflare:workers";
import { endOfUtcDay } from "../endOfUtcDay";

const NOTE_START = `INSERT INTO match_starts (day_ends_at, id, is_continued, players)
SELECT ?1, 'given-' || lower(hex(randomblob(8))), 0,
coalesce((SELECT json_array(id) FROM accounts WHERE username = ?2), '[]')`;

export async function noteStartsToday(count: number, username: string | null): Promise<void> {
  const note = env.DB.prepare(NOTE_START).bind(endOfUtcDay(Date.now()), username);
  await env.DB.batch(Array.from({ length: count }, () => note));
}

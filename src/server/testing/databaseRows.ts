import { env } from "cloudflare:workers";

const TABLE_QUERIES = [
  "SELECT * FROM accounts ORDER BY id",
  "SELECT * FROM rooms ORDER BY id",
  "SELECT * FROM logins ORDER BY token_hash",
  "SELECT * FROM failed_logins ORDER BY subject, failed_at, id",
  "SELECT * FROM sent_emails ORDER BY id",
  "SELECT * FROM email_links ORDER BY token_hash",
  "SELECT * FROM profile_changes ORDER BY account_id, id",
  "SELECT * FROM rejoin_waits ORDER BY room_id, account_id",
  "SELECT * FROM unfinished_matches ORDER BY account_id, room_id",
  "SELECT * FROM match_records ORDER BY id",
  "SELECT * FROM match_histories ORDER BY account_id, ended_at, record_id",
  "SELECT * FROM match_starts ORDER BY day_ends_at, id",
  "SELECT * FROM day_actions ORDER BY day_ends_at, room_id",
  "SELECT * FROM chat_days ORDER BY day_ends_at",
  "SELECT * FROM maintenance",
  "SELECT * FROM replays ORDER BY code, ended_at, room_id",
];

export async function databaseRows(): Promise<ReadonlyArray<unknown>> {
  const answers = await env.DB.batch(TABLE_QUERIES.map((query) => env.DB.prepare(query)));
  return answers.map(({ results }) => results);
}

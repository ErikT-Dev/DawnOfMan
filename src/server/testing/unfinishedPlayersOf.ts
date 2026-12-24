import { env } from "cloudflare:workers";

export async function unfinishedPlayersOf(id: string): Promise<ReadonlyArray<unknown>> {
  const { results } = await env.DB.prepare(
    `SELECT accounts.username FROM unfinished_matches
JOIN accounts ON accounts.id = unfinished_matches.account_id
WHERE unfinished_matches.room_id = ? ORDER BY accounts.username`,
  )
    .bind(id)
    .all();
  return results.map(({ username }) => username);
}

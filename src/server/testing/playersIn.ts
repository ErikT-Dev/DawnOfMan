import { env } from "cloudflare:workers";

export async function playersIn(code: string): Promise<ReadonlyArray<unknown>> {
  const { results } = await env.DB.prepare(
    `SELECT place.value ->> 'username' AS username FROM rooms, json_each(rooms.players) AS place
WHERE rooms.code = ? ORDER BY place.key`,
  )
    .bind(code)
    .all();
  return results.map((row) => row["username"]);
}

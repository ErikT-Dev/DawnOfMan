import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import type { AccountId } from "../shared/AccountId";
import { isBot } from "./isBot";

const FIND_DELETED_PLAYERS = `SELECT player.value AS id FROM json_each(?2) AS player
WHERE NOT EXISTS (SELECT 1 FROM accounts WHERE accounts.id = player.value)
AND EXISTS (SELECT 1 FROM rooms WHERE rooms.id = ?1)`;

const DELETED_PLAYERS_SCHEMA = v.array(v.object({ id: ACCOUNT_ID_SCHEMA }));

export async function findDeletedPlayers(
  db: D1Database,
  roomId: string,
  players: ReadonlyArray<AccountId>,
): Promise<ReadonlyArray<AccountId>> {
  const people = players.filter((account) => !isBot(account));
  const { results } = await db
    .prepare(FIND_DELETED_PLAYERS)
    .bind(roomId, JSON.stringify(people))
    .all();
  return v.parse(DELETED_PLAYERS_SCHEMA, results).map(({ id }) => id);
}

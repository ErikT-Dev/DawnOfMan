import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import type { AccountId } from "../shared/AccountId";
import type { HistoryPlayerView } from "../shared/HistoryPlayerView";
import { PLAYER_ICON_SCHEMA } from "../shared/PLAYER_ICON_SCHEMA";
import { readStoredJson } from "./readStoredJson";

const FIND_PLAYERS = `SELECT id AS account, username, icon FROM accounts
WHERE id IN (SELECT value FROM json_each(?))`;

const PLAYERS_SCHEMA = v.array(
  v.object({
    account: ACCOUNT_ID_SCHEMA,
    username: v.string(),
    icon: v.pipe(
      v.string(),
      v.transform((icon) => readStoredJson(icon, PLAYER_ICON_SCHEMA)),
    ),
  }),
);

export async function findHistoryPlayers(
  db: D1Database,
  accounts: ReadonlyArray<AccountId>,
): Promise<ReadonlyMap<AccountId, HistoryPlayerView>> {
  const { results } = await db.prepare(FIND_PLAYERS).bind(JSON.stringify(accounts)).all();
  return new Map(v.parse(PLAYERS_SCHEMA, results).map((player) => [player.account, player]));
}

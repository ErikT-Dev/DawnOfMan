import * as v from "valibot";
import type { SavedGameView } from "../shared/SavedGameView";
import { SEATS } from "../shared/SEATS";
import type { AccountId } from "../shared/AccountId";
import { accountsIn } from "./accountsIn";
import { isBot } from "./isBot";
import { publicPlayerOf } from "./publicPlayerOf";
import { readStoredJson } from "./readStoredJson";
import { ROOM_PLACES_SCHEMA } from "./ROOM_PLACES_SCHEMA";

const IS_STILL_PLAYING_BY_PLACE = SEATS.map(
  (seat) => `EXISTS (SELECT 1 FROM unfinished_matches WHERE room_id = rooms.id
AND account_id = rooms.match_players ->> '$[${String(seat - 1)}].account')`,
).join(", ");

const FIND_SAVED_GAMES = `SELECT rooms.code, rooms.round, rooms.closed_at AS closedAt,
own.victory_points AS victoryPoints, rooms.match_players AS matchPlayers, rooms.players AS waiting,
json_array(${IS_STILL_PLAYING_BY_PLACE}) AS stillPlaying
FROM unfinished_matches AS own JOIN rooms ON rooms.id = own.room_id
WHERE own.account_id = ?1 AND rooms.state IN ('saved', 'waiting') AND rooms.closed_at IS NOT NULL
ORDER BY rooms.closed_at DESC, rooms.code`;

const STILL_PLAYING_SCHEMA = v.array(v.number());

const SAVED_GAME_ROWS_SCHEMA = v.array(
  v.object({
    code: v.string(),
    round: v.number(),
    closedAt: v.number(),
    victoryPoints: v.number(),
    matchPlayers: ROOM_PLACES_SCHEMA,
    waiting: ROOM_PLACES_SCHEMA,
    stillPlaying: v.pipe(
      v.string(),
      v.transform((flags) => readStoredJson(flags, STILL_PLAYING_SCHEMA)),
    ),
  }),
);

export async function findSavedGames(
  db: D1Database,
  account: AccountId,
): Promise<ReadonlyArray<SavedGameView>> {
  const { results } = await db.prepare(FIND_SAVED_GAMES).bind(account).all();
  return v
    .parse(SAVED_GAME_ROWS_SCHEMA, results)
    .map(({ code, round, closedAt, victoryPoints, matchPlayers, waiting, stillPlaying }) => {
      const accountsWaiting = accountsIn({ players: waiting });
      return {
        code,
        round,
        victoryPoints,
        closedAt,
        players: matchPlayers.map((player, place) => ({
          ...publicPlayerOf(player),
          hasLeft: !isBot(player.account) && stillPlaying[place] !== 1,
          isWaiting: accountsWaiting.includes(player.account),
        })),
      };
    });
}

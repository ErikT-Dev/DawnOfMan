import * as v from "valibot";
import type { AccountId } from "../shared/AccountId";
import type { HistoryEntryView } from "../shared/HistoryEntryView";
import type { HistoryPlace } from "../shared/HistoryPlace";
import type { HistoryPlayerView } from "../shared/HistoryPlayerView";
import type { MatchHistoryView } from "../shared/MatchHistoryView";
import { findHistoryPlayers } from "./findHistoryPlayers";
import type { MatchRecord } from "./MatchRecord";
import { MATCH_RECORD_SCHEMA } from "./MATCH_RECORD_SCHEMA";
import { MATCHES_PER_HISTORY_PAGE } from "./MATCHES_PER_HISTORY_PAGE";
import { totalPointsOf } from "./totalPointsOf";

const BEFORE_THE_NEWEST: HistoryPlace = { endedAt: Number.MAX_SAFE_INTEGER, recordId: "" };

const FIND_PAGE = `SELECT match_records.id AS recordId, match_records.record
FROM match_histories JOIN match_records ON match_records.id = match_histories.record_id
WHERE match_histories.account_id = ?1
AND (match_histories.ended_at, match_histories.record_id) < (?2, ?3)
ORDER BY match_histories.ended_at DESC, match_histories.record_id DESC LIMIT ?4`;

const PAGE_SCHEMA = v.array(v.object({ recordId: v.string(), record: MATCH_RECORD_SCHEMA }));

type KeptRecord = v.InferOutput<typeof PAGE_SCHEMA>[number];

function winnersOf({ players }: MatchRecord): MatchRecord["players"] {
  return players.filter(({ result }) => result === "won");
}

function entriesFor(
  account: AccountId,
  { recordId, record }: KeptRecord,
  shown: ReadonlyMap<AccountId, HistoryPlayerView>,
): ReadonlyArray<HistoryEntryView> {
  return record.players
    .filter((player) => player.account === account)
    .map((own) => ({
      recordId,
      endedAt: record.endedAt,
      result: own.result,
      place: own.place,
      totalPoints: totalPointsOf(own),
      winners: winnersOf(record).map((winner) => ({
        player: shown.get(winner.account) ?? null,
        totalPoints: totalPointsOf(winner),
      })),
      playerCount: record.players.length,
      rounds: record.rounds,
    }));
}

export async function findMatchHistory(
  db: D1Database,
  account: AccountId,
  after: HistoryPlace | null,
): Promise<MatchHistoryView | null> {
  const { endedAt, recordId } = after ?? BEFORE_THE_NEWEST;
  const { results } = await db
    .prepare(FIND_PAGE)
    .bind(account, endedAt, recordId, MATCHES_PER_HISTORY_PAGE + 1)
    .all();
  const found = v.parse(PAGE_SCHEMA, results);
  const page = found.slice(0, MATCHES_PER_HISTORY_PAGE);
  const winners = page.flatMap(({ record }) => winnersOf(record).map((winner) => winner.account));
  const shown = await findHistoryPlayers(db, [account, ...winners]);
  const player = shown.get(account);
  const last = found.length > page.length ? page.at(-1) : undefined;
  return player === undefined
    ? null
    : {
        player,
        entries: page.flatMap((kept) => entriesFor(account, kept, shown)),
        moreAfter:
          last === undefined ? null : { endedAt: last.record.endedAt, recordId: last.recordId },
      };
}

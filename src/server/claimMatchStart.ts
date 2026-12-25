import { COUNT_SITE_MATCHES_TODAY } from "./COUNT_SITE_MATCHES_TODAY";
import { endOfUtcDay } from "./endOfUtcDay";
import { NOTE_UNFINISHED_MATCH } from "./NOTE_UNFINISHED_MATCH";
import { randomHex } from "./randomHex";
import { siteMatchesPerDayOf } from "./siteMatchesPerDayOf";

const START_ID_BYTES = 16;

type MatchStartClaim = {
  readonly roomId: string;
  readonly now: number;
  readonly claimedBy: string;
  readonly isStarting: string;
  readonly claim: string;
};

export async function claimMatchStart(
  env: Env,
  { roomId, now, claimedBy, isStarting, claim }: MatchStartClaim,
): Promise<boolean> {
  const db = env.DB;
  const noteStart = `INSERT INTO match_starts (day_ends_at, id, is_continued, players)
SELECT ?5, ?3, rooms.closed_at IS NOT NULL, (
  SELECT json_group_array(place.value ->> 'account') FROM json_each(rooms.players) AS place
) FROM rooms WHERE ${isStarting} AND rooms.is_test = 0 AND (${COUNT_SITE_MATCHES_TODAY}) < ?6`;
  const claiming = [roomId, now, randomHex(START_ID_BYTES), claimedBy] as const;
  const [, claimed] = await db.batch([
    db.prepare(noteStart).bind(...claiming, endOfUtcDay(now), siteMatchesPerDayOf(env)),
    db.prepare(claim).bind(...claiming),
    db.prepare(NOTE_UNFINISHED_MATCH).bind(roomId),
  ]);
  return (claimed?.meta.changes ?? 0) > 0;
}

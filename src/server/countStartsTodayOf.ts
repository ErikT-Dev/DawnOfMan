export function countStartsTodayOf(account: string): string {
  return `SELECT COUNT(*) FROM match_starts AS started, json_each(started.players) AS starter
WHERE started.day_ends_at > ?2 AND started.is_continued = 0 AND starter.value = ${account}`;
}

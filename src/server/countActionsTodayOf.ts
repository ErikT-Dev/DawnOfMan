export function countActionsTodayOf(account: string): string {
  return `SELECT coalesce(MAX(taken.value), 0) FROM day_actions AS noted, json_each(noted.actions) AS taken
WHERE noted.day_ends_at > ?2 AND taken.key = ${account}`;
}

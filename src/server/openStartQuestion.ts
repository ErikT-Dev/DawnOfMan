const OPEN_START_QUESTION = `UPDATE rooms SET asked_at = ?2
WHERE id = ?1 AND state = 'waiting' AND asked_at IS NULL AND json_array_length(players) = size`;

export async function openStartQuestion(
  db: D1Database,
  roomId: string,
  now: number,
): Promise<void> {
  await db.prepare(OPEN_START_QUESTION).bind(roomId, now).run();
}

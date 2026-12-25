import type { DayActions } from "./DayActions";

const NOTE_DAY_ACTIONS = `INSERT INTO day_actions (day_ends_at, room_id, actions) VALUES (?1, ?2, ?3)
ON CONFLICT DO UPDATE SET actions = json_patch(day_actions.actions, excluded.actions)`;

export function noteDayActions(
  db: D1Database,
  roomId: string,
  { dayEndsAt, actions }: DayActions,
): ReadonlyArray<D1PreparedStatement> {
  return dayEndsAt > Date.now() && Object.keys(actions).length > 0
    ? [db.prepare(NOTE_DAY_ACTIONS).bind(dayEndsAt, roomId, JSON.stringify(actions))]
    : [];
}

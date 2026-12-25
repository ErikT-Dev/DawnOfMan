export const IS_MATCH_START_NOTED = `(rooms.is_test = 1 OR EXISTS (
  SELECT 1 FROM match_starts AS noted WHERE noted.day_ends_at > ?2 AND noted.id = ?3
))`;

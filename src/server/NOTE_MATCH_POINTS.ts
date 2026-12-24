export const NOTE_MATCH_POINTS = `UPDATE unfinished_matches SET victory_points = (
  SELECT counted.value ->> 'points' FROM json_each(?2) AS counted
  WHERE counted.value ->> 'account' = unfinished_matches.account_id
)
WHERE room_id = ?1 AND account_id IN (SELECT value ->> 'account' FROM json_each(?2))`;

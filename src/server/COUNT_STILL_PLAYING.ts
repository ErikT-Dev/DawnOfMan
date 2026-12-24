import { IS_BOT_PLACE } from "./IS_BOT_PLACE";

export const COUNT_STILL_PLAYING = `SELECT count(*) FROM json_each(rooms.match_players) AS place
WHERE ${IS_BOT_PLACE} OR EXISTS (
  SELECT 1 FROM unfinished_matches
  WHERE account_id = place.value ->> 'account' AND room_id = rooms.id
)`;

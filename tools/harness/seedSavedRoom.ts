import type * as v from "valibot";
import type { TestHarness } from "wrangler";
import { PLACE_OF_ACCOUNT } from "../../src/server/PLACE_OF_ACCOUNT.ts";
import type { GIVEN_SITE_SCHEMA } from "./GIVEN_SITE_SCHEMA.ts";
import { queryRows } from "./queryRows.ts";

type GivenRoom = v.InferOutput<typeof GIVEN_SITE_SCHEMA>["rooms"][number];

const INSERT_SAVED_ROOM = `INSERT INTO rooms (id, code, size, public, state, players, accepted, created_at)
SELECT 'saved-' || ?1, ?1, ?2, ?3, 'saved',
json_group_array(json(${PLACE_OF_ACCOUNT}) ORDER BY listed.key), '[]', ?5
FROM (SELECT key, value FROM json_each(?4)) AS listed JOIN accounts ON accounts.username = listed.value`;

export async function seedSavedRoom(server: TestHarness, room: GivenRoom): Promise<void> {
  await queryRows(
    server,
    INSERT_SAVED_ROOM,
    room.code,
    room.size,
    room.public ? 1 : 0,
    JSON.stringify(room.players),
    Date.now(),
  );
}

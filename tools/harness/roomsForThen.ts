import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { readRoomRows } from "./readRoomRows.ts";
import type { ROOM_ROW_SCHEMA } from "./ROOM_ROW_SCHEMA.ts";
import type { SiteBindings } from "./SiteBindings.ts";
import type { SiteContext } from "./SiteContext.ts";

type RoomRow = v.InferOutput<typeof ROOM_ROW_SCHEMA>;

const EXPECTED_ROOMS_SCHEMA = v.array(
  v.object({ code: v.string(), players: v.optional(v.array(v.string())),
    match: v.optional(v.strictObject({ away: v.array(v.number()) })),
  }),
);

function isSameGroup(actual: ReadonlyArray<string>, expected: ReadonlyArray<string>): boolean {
  return JSON.stringify([...actual].sort()) === JSON.stringify([...expected].sort());
}

function playersForThen(
  state: string,
  actual: ReadonlyArray<string>,
  expected: ReadonlyArray<string> | undefined,
): ReadonlyArray<string> {
  return state === "running" && expected !== undefined && isSameGroup(actual, expected)
    ? expected
    : actual;
}

async function awayPlayersOf(
  server: TestHarness,
  room: RoomRow,
  listed: ReadonlyArray<string> | undefined,
): Promise<ReadonlyArray<number>> {
  if (listed === undefined) {
    throw new Error(`then rooms.match.away needs the players of ${room.code}, who it numbers`);
  }
  const env = await server.getWorker<SiteBindings>().getEnv();
  const connected = await env.ROOMS.getByName(room.id).connectedAccounts();
  const away = room.players
    .filter(({ account }) => !connected.includes(account))
    .map(({ username }) => username);
  return listed.flatMap((name, index) => (away.includes(name) ? [index + 1] : []));
}

export async function roomsForThen(
  context: SiteContext,
  expected: unknown,
): Promise<ReadonlyArray<unknown>> {
  const rooms = [];
  for (const { code, players, match } of v.parse(EXPECTED_ROOMS_SCHEMA, expected)) {
    const [row] = await readRoomRows(context.server, "code = ?1", code);
    rooms.push(
      row === undefined
        ? { code, exists: false }
        : {
            code: row.code,
            size: row.size,
            public: row.public === 1,
            players: playersForThen(
              row.state,
              row.players.map(({ username }) => username),
              players,
            ),
            state: row.state,
            match:
              match === undefined
                ? undefined
                : { away: await awayPlayersOf(context.server, row, players) },
            exists: true,
          },
    );
  }
  return rooms;
}

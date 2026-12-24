import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { chatForThen } from "./chatForThen.ts";
import { inExpectedOrder } from "./inExpectedOrder.ts";
import { matchValueForThen } from "./matchValueForThen.ts";
import { playersInMatchOf } from "./playersInMatchOf.ts";
import { matchWentOnAt } from "./matchWentOnAt.ts";
import { readRoomRows } from "./readRoomRows.ts";
import { readSavedMatch } from "./readSavedMatch.ts";
import type { ROOM_ROW_SCHEMA } from "./ROOM_ROW_SCHEMA.ts";
import { timeBanksForThen } from "./timeBanksForThen.ts";
import { turnClockForThen } from "./turnClockForThen.ts";
import type { SiteBindings } from "./SiteBindings.ts";
import type { SiteContext } from "./SiteContext.ts";

type RoomRow = v.InferOutput<typeof ROOM_ROW_SCHEMA>;

const EXPECTED_ROOMS_SCHEMA = v.array(
  v.object({ code: v.string(), players: v.optional(v.array(v.string())),
    match: v.optional(v.record(v.string(), v.unknown())),
    chat: v.optional(v.unknown()),
  }),
);

async function playersForThen(
  server: TestHarness,
  room: RoomRow,
  expected: ReadonlyArray<string> | undefined,
): Promise<ReadonlyArray<string>> {
  const players =
    room.state === "saved"
      ? await playersInMatchOf(server, room.id)
      : room.players.map(({ username }) => username);
  return room.state === "waiting" || expected === undefined
    ? players
    : inExpectedOrder(players, expected);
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

async function matchForThen(
  { server, startedAt }: SiteContext,
  room: RoomRow,
  listed: ReadonlyArray<string> | undefined,
  expected: Readonly<Record<string, unknown>>,
): Promise<Readonly<Record<string, unknown>>> {
  const { away, clock, ...stateFields } = expected;
  const { game } = await readSavedMatch(server, room.id);
  const now = Date.now();
  const realMs = now - ((await matchWentOnAt(server, room.id)) ?? startedAt);
  const shown = Object.fromEntries(
    Object.entries(stateFields).map(([field, value]) => [
      field,
      matchValueForThen(game, now, field, value),
    ]),
  );
  return {
    ...(away === undefined ? {} : { away: await awayPlayersOf(server, room, listed) }),
    ...(clock === undefined
      ? {}
      : { clock: turnClockForThen(game, clock, { now, realMs }) }),
    ...shown,
    ...("tribes" in shown
      ? { tribes: timeBanksForThen(shown["tribes"], stateFields["tribes"], realMs) }
      : {}),
  };
}

export async function roomsForThen(
  context: SiteContext,
  expected: unknown,
): Promise<ReadonlyArray<unknown>> {
  const rooms = [];
  for (const { code, players, match, chat } of v.parse(EXPECTED_ROOMS_SCHEMA, expected)) {
    const [row] = await readRoomRows(context.server, "code = ?1", code);
    rooms.push(
      row === undefined
        ? { code, exists: false }
        : {
            code: row.code,
            size: row.size,
            public: row.public === 1,
            players: await playersForThen(context.server, row, players),
            state: row.state,
            chat: chat === undefined ? undefined : await chatForThen(context.server, row.id),
            match:
              match === undefined
                ? undefined
                : await matchForThen(context, row, players, match),
            exists: true,
          },
    );
  }
  return rooms;
}

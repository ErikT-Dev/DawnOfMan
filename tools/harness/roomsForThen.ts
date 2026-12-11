import * as v from "valibot";
import { readRoomRows } from "./readRoomRows.ts";
import type { SiteContext } from "./SiteContext.ts";

const EXPECTED_ROOMS_SCHEMA = v.array(
  v.object({ code: v.string(), players: v.optional(v.array(v.string())) }),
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

export async function roomsForThen(
  context: SiteContext,
  expected: unknown,
): Promise<ReadonlyArray<unknown>> {
  const rooms = [];
  for (const { code, players } of v.parse(EXPECTED_ROOMS_SCHEMA, expected)) {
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
            exists: true,
          },
    );
  }
  return rooms;
}

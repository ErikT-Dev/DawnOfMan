import type { TestHarness } from "wrangler";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GivenMatch } from "../../src/rules/GivenMatch.ts";
import { PLAYER_COUNTS } from "../../src/rules/PLAYER_COUNTS.ts";
import { SEATS } from "../../src/shared/SEATS.ts";
import { readRoomRows } from "./readRoomRows.ts";
import { roomStorageOf } from "./roomStorageOf.ts";
import type { SiteBindings } from "./SiteBindings.ts";

const WRITE_MATCH = `UPDATE saved_match SET state = json_object('game', json(?1), 'players', json(?2)),
setup = json_set(setup, '$.seats', json(?3)), seed = ?4`;

type RoomToGive = {
  readonly code: string;
  readonly players: ReadonlyArray<string>;
  readonly match: GivenMatch;
};

async function restartRoom(server: TestHarness, roomId: string): Promise<void> {
  const env = await server.getWorker<SiteBindings>().getEnv();
  await env.ROOMS.getByName(roomId)
    .restart()
    .catch(() => undefined);
}

export async function giveMatch(
  server: TestHarness,
  { code, players, match }: RoomToGive,
): Promise<void> {
  const [room] = await readRoomRows(server, "code = ?1", code);
  const playerCount = PLAYER_COUNTS.find((count) => count === players.length);
  if (room === undefined || playerCount === undefined) {
    throw new Error(`the room ${code} in given has no match to change`);
  }
  const state = createStateFromGiven({ ...match, players: playerCount });
  const seats = players.map((name, index) => ({
    seat: SEATS[index],
    account: room.players.find(({ username }) => username === name)?.account,
  }));
  const storage = await roomStorageOf(server, room.id);
  await storage.exec(
    WRITE_MATCH,
    JSON.stringify({ ...state, turnClock: { ...state.turnClock, runningSince: Date.now() } }),
    JSON.stringify(seats.map((seat) => ({ ...seat, stateVersion: 1 }))),
    JSON.stringify(seats),
    match.seed ?? 1,
  );
  await restartRoom(server, room.id);
}

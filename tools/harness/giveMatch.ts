import { apply } from "../../src/rules/apply.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import { queryRows } from "./queryRows.ts";
import type { TestHarness } from "wrangler";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { GivenMatch } from "../../src/rules/GivenMatch.ts";
import { PLAYER_COUNTS } from "../../src/rules/PLAYER_COUNTS.ts";
import { SEATS } from "../../src/shared/SEATS.ts";
import { readRoomRows } from "./readRoomRows.ts";
import { restartRoom } from "./restartRoom.ts";
import { roomStorageOf } from "./roomStorageOf.ts";

const WRITE_MATCH = `UPDATE saved_match SET state = json_set(state, '$.game', json(?1), '$.players', json(?2)),
setup = json_set(setup, '$.seats', json(?3)), seed = ?4`;

const FORGET_LEAVER = "DELETE FROM unfinished_matches WHERE room_id = ?1 AND account_id = ?2";

type RoomToGive = {
  readonly code: string;
  readonly players: ReadonlyArray<string>;
  readonly match: GivenMatch & { readonly left: ReadonlyArray<Seat> };
};

function withClocksFromNow(state: GameState): GameState {
  const now = Date.now();
  return state.waitingChoice === null
    ? { ...state, turnClock: { ...state.turnClock, runningSince: now } }
    : { ...state, choiceClockStartedAt: now };
}

function withPlayersGone(state: GameState, seats: ReadonlyArray<Seat>): GameState {
  const [by] = seats;
  if (by === undefined) {
    return state;
  }
  const left = apply(state, { type: "leave_match", by, seats, receivedAt: Date.now() });
  if (!left.ok || left.value.winners !== null || left.value.turn !== state.turn) {
    throw new Error("a given match needs 2 players still in it, one of whom has the turn");
  }
  return left.value;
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
    JSON.stringify(withPlayersGone(withClocksFromNow(state), match.left)),
    JSON.stringify(seats.map((seat) => ({ ...seat, stateVersion: 1 }))),
    JSON.stringify(seats),
    match.seed ?? 1,
  );
  await restartRoom(server, room.id);
  for (const seat of match.left) {
    await queryRows(server, FORGET_LEAVER, room.id, seats[seat - 1]?.account ?? "");
  }
}

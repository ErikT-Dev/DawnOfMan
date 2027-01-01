import { evictDurableObject, runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it, vi, type MockInstance } from "vitest";
import { closeVoteRefusalOf } from "../shared/closeVoteRefusalOf";
import { ROOM_VIEW_SCHEMA } from "../shared/ROOM_VIEW_SCHEMA";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { RoomView } from "../shared/RoomView";
import { readMatchRow } from "./readMatchRow";
import type { Room } from "./Room";
import type { SavedRoomState } from "./SavedRoomState";
import { alarmOf } from "./testing/alarmOf";
import { databaseRows } from "./testing/databaseRows";
import { makeGuestToken } from "./testing/makeGuestToken";
import { matchEndedOnWaking } from "./testing/matchEndedOnWaking";
import { rejectedReply } from "./testing/rejectedReply";
import { roomIdOf } from "./testing/roomIdOf";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { waitingRoom } from "./testing/waitingRoom";

const VOTE_LASTS_MS = 60_000;
const ROOM_MESSAGE_SCHEMA = v.object({ type: v.literal("room_view"), room: ROOM_VIEW_SCHEMA });

const WRITTEN_SCHEMA = v.object({ rowsWritten: v.number() });

type RoomTab = { readonly received: ReadonlyArray<unknown>; readonly close: () => void };
type VotingRoom = {
  readonly id: string;
  readonly code: string;
  readonly tokens: ReadonlyArray<string>;
  readonly tabs: ReadonlyArray<RoomTab>;
};

async function openTab(code: string, token: string): Promise<RoomTab> {
  const { webSocket: socket } = await exports.default.fetch(
    `https://dawn-of-man.test/api/rooms/${code}/connect`,
    { headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": `dawn-of-man, ${token}` } },
  );
  if (socket === null) {
    throw new Error("the room did not open a connection");
  }
  const received: unknown[] = [];
  socket.addEventListener("message", (event) => {
    received.push(JSON.parse(String(event.data)));
  });
  socket.accept();
  return {
    received,
    close: () => {
      socket.close(1000, "done");
    },
  };
}

async function votingRoom(names: ReadonlyArray<string>): Promise<VotingRoom> {
  const tokens = await waitingRoom(names.length, names);
  for (const token of tokens) {
    await sendAs(token, "answer_start", { answer: "yes" });
  }
  const { code } = roomOfReply((await sendAs(tokens[0] ?? "", "open_site")).reply);
  const tabs = [];
  for (const token of tokens) {
    tabs.push(await openTab(code, token));
  }
  return { id: await roomIdOf(code), code, tokens, tabs };
}

function roomViewsIn({ received }: RoomTab): ReadonlyArray<RoomView> {
  return received.flatMap((message) => {
    const read = v.safeParse(ROOM_MESSAGE_SCHEMA, message);
    return read.success ? [read.output.room] : [];
  });
}

function voteIn(tab: RoomTab | undefined): RoomView["closeVote"] | undefined {
  return tab === undefined ? undefined : roomViewsIn(tab).at(-1)?.closeVote;
}

function voteRefusalIn(tab: RoomTab | undefined, round: number): string | null | undefined {
  const room = tab === undefined ? undefined : roomViewsIn(tab).at(-1);
  return room === undefined ? undefined : closeVoteRefusalOf(room, round);
}

async function call({ tokens, code }: VotingRoom, player: number): Promise<unknown> {
  return (await sendAs(tokens[player] ?? "", "call_close_vote", { code })).reply;
}

async function answer(
  { tokens, code }: VotingRoom,
  player: number,
  given: "yes" | "no",
): Promise<unknown> {
  return (await sendAs(tokens[player] ?? "", "answer_close_vote", { code, answer: given })).reply;
}

async function letVoteTimePass({ id }: VotingRoom, byMs: number): Promise<void> {
  const stub = env.ROOMS.getByName(id);
  await runInDurableObject(stub, (instance, { storage }) => {
    storage.sql.exec("UPDATE close_vote SET called_at = called_at - ?", byMs);
  });
  await evictDurableObject(stub);
}

async function stateOf({ id }: VotingRoom): Promise<unknown> {
  return env.DB.prepare("SELECT state FROM rooms WHERE id = ?").bind(id).first("state");
}

async function savedPlayersOf({ id }: VotingRoom): Promise<SavedRoomState> {
  return runInDurableObject(
    env.ROOMS.getByName(id),
    (instance, { storage }) => readMatchRow(storage.sql).state,
  );
}

async function accountOf(username: string): Promise<unknown> {
  return env.DB.prepare("SELECT id FROM accounts WHERE username = ?").bind(username).first("id");
}

function rowsWrittenBy(writes: MockInstance<SqlStorage["exec"]>): number {
  return writes.mock.results.reduce(
    (sum, { value }) => sum + v.parse(WRITTEN_SCHEMA, value).rowsWritten,
    0,
  );
}

describe("a vote to close a match", () => {
  it("is shown to every player with who called it and how many said yes", async () => {
    const room = await votingRoom(["Shown1", "Shown2", "Shown3"]);

    expect(await call(room, 0)).toMatchObject({ type: "site_view" });

    const called = { calledBy: "Shown1", askedCount: 2, yesCount: 0 };
    await expect.poll(() => voteIn(room.tabs[0])).toMatchObject({ ...called, mustAnswer: false });
    await expect.poll(() => voteIn(room.tabs[1])).toMatchObject({ ...called, mustAnswer: true });
    await expect.poll(() => voteIn(room.tabs[2])).toMatchObject({ ...called, mustAnswer: true });
    const endsAt = voteIn(room.tabs[0])?.endsAt ?? 0;
    expect(endsAt).toBeGreaterThan(Date.now());
    expect(endsAt).toBeLessThanOrEqual(Date.now() + VOTE_LASTS_MS);
    expect(await alarmOf(room.id)).toBe(endsAt);

    await answer(room, 1, "yes");

    const answered = { calledBy: "Shown1", askedCount: 2, yesCount: 1, endsAt };
    await expect.poll(() => voteIn(room.tabs[0])).toEqual({ ...answered, mustAnswer: false });
    await expect.poll(() => voteIn(room.tabs[1])).toEqual({ ...answered, mustAnswer: false });
    await expect.poll(() => voteIn(room.tabs[2])).toEqual({ ...answered, mustAnswer: true });
  });

  it("ends by the alarm after a minute, everyone is told, and the caller cannot call again", async () => {
    const room = await votingRoom(["Ends1", "Ends2"]);
    const turnAlarm = await alarmOf(room.id);
    await call(room, 0);
    await expect.poll(() => voteIn(room.tabs[1])).toMatchObject({ mustAnswer: true });
    await letVoteTimePass(room, VOTE_LASTS_MS);

    expect(await answer(room, 1, "yes")).toEqual(rejectedReply("no_question_open"));
    await runDurableObjectAlarm(env.ROOMS.getByName(room.id));

    await expect.poll(() => voteIn(room.tabs[0])).toBeNull();
    await expect.poll(() => voteIn(room.tabs[1])).toBeNull();
    expect(await alarmOf(room.id)).toBe(turnAlarm);
    expect(await stateOf(room)).toBe("running");
    expect(await call(room, 0)).toEqual(rejectedReply("vote_limit"));
    expect(await call(room, 1)).toMatchObject({ type: "site_view" });
  });

  it("tells each player alone why they cannot call a vote now", async () => {
    const room = await votingRoom(["Why1", "Why2"]);
    expect(voteRefusalIn(room.tabs[0], 1)).toBeNull();
    await call(room, 0);
    await expect.poll(() => voteRefusalIn(room.tabs[0], 1)).toBe("vote_open");
    await expect.poll(() => voteRefusalIn(room.tabs[1], 1)).toBe("vote_open");
    await answer(room, 1, "no");
    await expect.poll(() => voteRefusalIn(room.tabs[0], 1)).toBe("vote_limit");
    await expect.poll(() => voteRefusalIn(room.tabs[1], 1)).toBeNull();
    expect(voteRefusalIn(room.tabs[0], 2)).toBeNull();
    const seenByOther = room.tabs[1] === undefined ? [] : roomViewsIn(room.tabs[1]);
    expect(seenByOther.every((seen) => seen.calledCloseVoteInRound === null)).toBe(true);
  });

  it("goes on after the room was restarted, and its last yes closes the match", async () => {
    const room = await votingRoom(["Restart1", "Restart2", "Restart3"]);
    await call(room, 0);
    await answer(room, 1, "yes");
    await evictDurableObject(env.ROOMS.getByName(room.id));

    expect(await call(room, 2)).toEqual(rejectedReply("vote_open"));
    expect(await answer(room, 2, "yes")).toMatchObject({ view: { room: null } });

    expect(await stateOf(room)).toBe("saved");
    expect(await alarmOf(room.id)).toBeNull();
  });

  it("can still be answered by a player who went away after being asked", async () => {
    const room = await votingRoom(["Back1", "Back2", "Back3"]);
    await call(room, 0);
    room.tabs[1]?.close();
    await expect.poll(async () => env.ROOMS.getByName(room.id).connectedAccounts()).toHaveLength(2);
    expect(await answer(room, 2, "yes")).toMatchObject({ type: "site_view" });
    expect(await stateOf(room)).toBe("running");

    const back = await openTab(room.code, room.tokens[1] ?? "");

    await expect
      .poll(() => voteIn(back))
      .toMatchObject({ askedCount: 2, yesCount: 1, mustAnswer: true });
    await answer(room, 1, "yes");
    expect(await stateOf(room)).toBe("saved");
  });

  it("counts a repeated yes once and takes no other answer after it", async () => {
    const room = await votingRoom(["Twice1", "Twice2", "Twice3"]);
    await call(room, 0);
    await answer(room, 1, "yes");

    expect(await answer(room, 1, "yes")).toMatchObject({ type: "site_view" });
    expect(await answer(room, 1, "no")).toEqual(rejectedReply("no_question_open"));
    expect(await answer(room, 0, "yes")).toEqual(rejectedReply("no_question_open"));

    await expect.poll(() => voteIn(room.tabs[2])).toMatchObject({ yesCount: 1 });
    expect(await stateOf(room)).toBe("running");
  });

  it("writes one row for a call and one for an answer once a vote was called before", async () => {
    const room = await votingRoom(["Rows1", "Rows2", "Rows3"]);
    await call(room, 0);
    await letVoteTimePass(room, VOTE_LASTS_MS);
    const { players } = await savedPlayersOf(room);
    const firstCaller = await accountOf("Rows1");
    const [caller, asked] = players.filter(({ account }) => account !== firstCaller);
    if (caller === undefined || asked === undefined) {
      throw new Error("the match has no players");
    }
    const intent = { protocolVersion: PROTOCOL_VERSION, code: room.code };

    const written = await runInDurableObject(
      env.ROOMS.getByName(room.id),
      async (instance: Room, { storage }) => {
        const writes = vi.spyOn(storage.sql, "exec");
        await instance.takeCloseVote(caller.account, { ...intent, type: "call_close_vote" });
        const afterCall = rowsWrittenBy(writes);
        await instance.takeCloseVote(asked.account, {
          ...intent,
          type: "answer_close_vote",
          answer: "yes",
        });
        return [afterCall, rowsWrittenBy(writes) - afterCall];
      },
    );
    expect(written).toEqual([1, 1]);
  });
});

describe("a close vote sent by someone who may not", () => {
  it("is refused for a stranger, an unknown code and an answer that is neither yes nor no", async () => {
    const room = await votingRoom(["Hostile1", "Hostile2"]);
    const stranger = await makeGuestToken("Hostile3");
    await call(room, 0);
    const [owner = "", other = ""] = room.tokens;
    const { code } = room;
    const before = await databaseRows();

    const refused = [
      await sendAs(stranger, "call_close_vote", { code }),
      await sendAs(stranger, "answer_close_vote", { code, answer: "no" }),
      await sendAs(owner, "call_close_vote", { code: "ZZZZZZ" }),
      await sendAs(other, "answer_close_vote", { code: "ZZZZZZ", answer: "no" }),
    ];
    const malformed = [
      await sendAs(other, "answer_close_vote", { code, answer: "maybe" }),
      await sendAs(other, "answer_close_vote", { answer: "yes" }),
      await sendAs(owner, "call_close_vote", { code: 7 }),
    ];

    expect(refused.map(({ reply }) => reply)).toEqual(
      refused.map(() => rejectedReply("not_a_player")),
    );
    expect(malformed.map(({ reply }) => reply)).toEqual(
      malformed.map(() => rejectedReply("malformed_message")),
    );
    expect(await databaseRows()).toEqual(before);
    await expect.poll(() => voteIn(room.tabs[1])).toMatchObject({ yesCount: 0, mustAnswer: true });
  });

  it("is refused in a waiting room and after the end of the match", async () => {
    const [waiting = ""] = await waitingRoom(3, ["NoMatch1", "NoMatch2"]);
    const { code } = roomOfReply((await sendAs(waiting, "open_site")).reply);
    const ended = await matchEndedOnWaking("NoMatch3", "NoMatch4");

    const calls = [
      await sendAs(waiting, "call_close_vote", { code }),
      await sendAs(ended.tokens[0], "call_close_vote", { code: ended.code }),
    ];
    const { reply } = await sendAs(waiting, "answer_close_vote", { code, answer: "yes" });

    expect(calls.map(({ reply: called }) => called)).toEqual(
      calls.map(() => rejectedReply("not_a_player")),
    );
    expect(reply).toEqual(rejectedReply("no_question_open"));
  });
});

describe("a vote in a test match", () => {
  it("closes the match at once, since its bots say yes", async () => {
    const token = await makeGuestToken("VoteBots1");
    await exports.default.fetch("https://dawn-of-man.test/site/test-rooms", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.SITE_SECRET}` },
      body: JSON.stringify({
        type: "create_test_room",
        protocolVersion: PROTOCOL_VERSION,
        token,
        size: 3,
      }),
    });
    const { code } = roomOfReply((await sendAs(token, "open_site")).reply);
    const id = await roomIdOf(code);

    const { reply } = await sendAs(token, "call_close_vote", { code });

    expect(reply).toMatchObject({ view: { room: null } });
    expect(await stateOf({ id, code, tokens: [token], tabs: [] })).toBe("saved");
  });
});

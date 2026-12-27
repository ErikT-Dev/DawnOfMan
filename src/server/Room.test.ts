import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { hexNeighbours } from "../rules/hexNeighbours";
import { isFaceDownAt } from "../rules/isFaceDownAt";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { Seat } from "../shared/Seat";
import type { SessionToken } from "../shared/SessionToken";
import type { AccountId } from "../shared/AccountId";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { findRoom } from "./findRoom";
import { hasTable } from "./hasTable";
import { roomConnectionRequest } from "./roomConnectionRequest";
import { SAVE_SCHEMA_VERSION } from "./SAVE_SCHEMA_VERSION";
import { saveAcceptedAction } from "./saveAcceptedAction";
import { SESSION_TOKEN_SCHEMA } from "./SESSION_TOKEN_SCHEMA";
import { startRoomMatch } from "./startRoomMatch";
import { roomOfReply } from "./testing/roomOfReply";
import { savedStateOf } from "./testing/savedStateOf";
import { sendAs } from "./testing/sendAs";
import { startedMatch } from "./testing/startedMatch";
import { withoutServerTime } from "./testing/withoutServerTime";

const ANN = v.parse(ACCOUNT_ID_SCHEMA, "ann");
const BOB = v.parse(ACCOUNT_ID_SCHEMA, "bob");
const CID = v.parse(ACCOUNT_ID_SCHEMA, "cid");
const TOKENS: Readonly<Record<string, SessionToken>> = {
  ann: v.parse(SESSION_TOKEN_SCHEMA, "ann-token"),
  bob: v.parse(SESSION_TOKEN_SCHEMA, "bob-token"),
  cid: v.parse(SESSION_TOKEN_SCHEMA, "cid-token"),
};

type TestConnection = {
  readonly next: () => Promise<unknown>;
  readonly send: (message: Readonly<Record<string, unknown>>) => void;
  readonly closed: Promise<number>;
  readonly close: () => void;
};

function tokenOf(account: AccountId): SessionToken {
  const token = TOKENS[account];
  if (token === undefined) {
    throw new Error(`no token for ${account}`);
  }
  return token;
}

async function connect(
  room: string,
  account: AccountId,
  token = tokenOf(account),
): Promise<TestConnection> {
  const response = await env.ROOMS.getByName(room).fetch(roomConnectionRequest(account, token));
  const socket = response.webSocket;
  if (socket === null) {
    throw new Error("the room did not open a connection");
  }
  const queue: unknown[] = [];
  const waiting: ((message: unknown) => void)[] = [];
  socket.addEventListener("message", (event) => {
    const message: unknown = JSON.parse(String(event.data));
    const resolve = waiting.shift();
    if (resolve === undefined) {
      queue.push(message);
    } else {
      resolve(message);
    }
  });
  const closed = new Promise<number>((resolve) => {
    socket.addEventListener("close", (event) => {
      resolve(event.code);
    });
  });
  socket.accept();
  return {
    next: () =>
      queue.length > 0
        ? Promise.resolve(queue.shift())
        : new Promise((resolve) => {
            waiting.push(resolve);
          }),
    send: (message) => {
      socket.send(JSON.stringify({ protocolVersion: PROTOCOL_VERSION, token, ...message }));
    },
    closed,
    close: () => {
      socket.close(1000, "done");
    },
  };
}

async function startMatch(room: string): Promise<Readonly<Record<Seat, AccountId>>> {
  const seats = await env.ROOMS.getByName(room).startMatch([ANN, BOB]);
  const bySeat = new Map(seats.map(({ seat, account }) => [seat, account]));
  const first = bySeat.get(1);
  const second = bySeat.get(2);
  if (first === undefined || second === undefined) {
    throw new Error("the match did not seat two players");
  }
  return { 1: first, 2: second, 3: first, 4: first };
}

async function replayOf(room: string): Promise<unknown> {
  const replay = await env.ROOMS.getByName(room).replay();
  return replay === null ? null : JSON.parse(replay);
}

describe("Room", () => {
  it("sends a player in the match their current view when they connect", async () => {
    const seats = await startMatch("connect-view");
    const first = await connect("connect-view", seats[1]);

    expect(await first.next()).toMatchObject({
      type: "view",
      view: { seat: 1, stateVersion: 1, round: 1, turn: 1 },
    });
  });

  it("acknowledges an accepted action and sends the new view to every player", async () => {
    const seats = await startMatch("accepted-action");
    const first = await connect("accepted-action", seats[1]);
    const second = await connect("accepted-action", seats[2]);
    await first.next();
    await second.next();
    await first.next();

    first.send({ type: "end_turn", actionId: "a1", stateVersion: 1 });

    expect(await first.next()).toMatchObject({ type: "accepted", actionId: "a1" });
    expect(await first.next()).toMatchObject({ type: "view", view: { stateVersion: 2 } });
    expect(await second.next()).toMatchObject({ type: "view", view: { stateVersion: 2 } });
    expect(await replayOf("accepted-action")).toMatchObject({
      actionLog: [{ actionId: "a1", action: { type: "end_turn", by: 1 } }],
    });
  });

  it("continues from storage after the room is evicted between two messages", async () => {
    const seats = await startMatch("evicted");
    const first = await connect("evicted", seats[1]);
    await first.next();
    first.send({ type: "end_turn", actionId: "a1", stateVersion: 1 });
    await first.next();
    const viewBefore = await first.next();

    await evictDurableObject(env.ROOMS.getByName("evicted"));
    first.send({ type: "resync" });
    const viewAfter = await first.next();
    first.send({ type: "end_turn", actionId: "a1", stateVersion: 1 });
    const resent = await first.next();

    expect(withoutServerTime(viewAfter)).toEqual(withoutServerTime(viewBefore));
    expect(resent).toMatchObject({ type: "accepted", actionId: "a1" });
    expect(await replayOf("evicted")).toMatchObject({ actionLog: [{ actionId: "a1" }] });
  });

  it("goes on with a scouting after the room is evicted halfway", async () => {
    const seats = await startMatch("scouting-evicted");
    const first = await connect("scouting-evicted", seats[1]);
    const { game: started } = await savedStateOf("scouting-evicted");
    const unit = started.tribes[0]?.units[0]?.at ?? "0,0";
    const [at] = hexNeighbours(unit).filter((place) => isFaceDownAt(started, place));
    await first.next();
    first.send({ type: "start_scouting", unit, at, actionId: "s1", stateVersion: 1 });
    expect(await first.next()).toMatchObject({ type: "accepted", actionId: "s1" });
    const viewBefore = await first.next();

    await evictDurableObject(env.ROOMS.getByName("scouting-evicted"));
    first.send({ type: "resync" });
    const viewAfter = await first.next();
    first.send({ type: "end_turn", actionId: "s2", stateVersion: 2 });

    expect(viewBefore).toMatchObject({ view: { own: { scouting: { unit, opened: [at] } } } });
    expect(withoutServerTime(viewAfter)).toEqual(withoutServerTime(viewBefore));
    expect(await first.next()).toMatchObject({ type: "rejected", reason: "choice_waiting" });
  });

  it("checks a rejected action again when it is resent after the room is evicted", async () => {
    const seats = await startMatch("rejected-evicted");
    const first = await connect("rejected-evicted", seats[1]);
    const second = await connect("rejected-evicted", seats[2]);
    await first.next();
    await second.next();
    second.send({ type: "end_turn", actionId: "r1", stateVersion: 1 });
    const rejected = await second.next();
    first.send({ type: "end_turn", actionId: "a1", stateVersion: 1 });
    await first.next();
    const secondView = await second.next();

    await evictDurableObject(env.ROOMS.getByName("rejected-evicted"));
    second.send({ type: "end_turn", actionId: "r1", stateVersion: 2 });

    expect(rejected).toMatchObject({ type: "rejected", actionId: "r1", reason: "not_your_turn" });
    expect(secondView).toMatchObject({ type: "view", view: { stateVersion: 2, turn: 2 } });
    expect(await second.next()).toMatchObject({ type: "accepted", actionId: "r1" });
  });

  it("writes at most two rows for an accepted action", async () => {
    await startMatch("rows-written");
    const { room } = startRoomMatch([ANN, BOB], 1, 0);
    const logged = { actionId: v.parse(v.pipe(v.string(), v.brand("ActionId")), "a1") };

    const rowsWritten = await runInDurableObject(
      env.ROOMS.getByName("rows-written"),
      (instance, state) =>
        saveAcceptedAction(
          state.storage.sql,
          { room, actionCount: 1 },
          { ...logged, action: { type: "end_turn", by: 1, receivedAt: 0 } },
        ),
    );

    expect(rowsWritten).toBeLessThanOrEqual(2);
  });

  it("keeps the seat of a player who is away and sends them the match when they return", async () => {
    const seats = await startMatch("away");
    const first = await connect("away", seats[1]);
    const second = await connect("away", seats[2]);
    await first.next();
    await second.next();
    second.close();
    await first.next();
    await first.next();

    first.send({ type: "end_turn", actionId: "a1", stateVersion: 1 });
    await first.next();
    const returned = await connect("away", seats[2]);

    expect(await returned.next()).toMatchObject({
      type: "view",
      view: { seat: 2, turn: 2, stateVersion: 2 },
    });
  });

  it("lists the match's players that have a connection open", async () => {
    await startMatch("online");
    await connect("online", ANN);
    await connect("online", CID);

    expect(await env.ROOMS.getByName("online").connectedAccounts()).toEqual([ANN]);
  });

  it("refuses a message whose token is not the one the connection was opened with", async () => {
    const seats = await startMatch("other-token");
    const other = seats[1] === ANN ? BOB : ANN;
    const first = await connect("other-token", seats[1]);
    await first.next();

    first.send({ type: "resync", token: tokenOf(other) });

    expect(await first.next()).toMatchObject({ type: "rejected", reason: "invalid_token" });
  });

  it("refuses a message from an account that is not in the match", async () => {
    await startMatch("outsider");
    const outsider = await connect("outsider", CID);

    outsider.send({ type: "resync" });

    expect(await outsider.next()).toMatchObject({ type: "rejected", reason: "not_in_room" });
  });

  it("refuses a message while the room has no match", async () => {
    const outsider = await connect("no-match", CID);

    outsider.send({ type: "resync" });

    expect(await outsider.next()).toMatchObject({ type: "rejected", reason: "not_in_room" });
  });

  it("closes itself, deletes its chat and match and frees its players when its save is outdated", async () => {
    const [code, token] = await startedMatch("Outdated1", "Outdated2");
    const room = await findRoom(env.DB, { code });
    const [player] = room?.players ?? [];
    if (room === null || player === undefined) {
      throw new Error("the match did not start");
    }
    const first = await connect(room.id, player.account, tokenOf(ANN));
    await first.next();
    const stub = env.ROOMS.getByName(room.id);
    await runInDurableObject(stub, (instance, state) => {
      state.storage.sql.exec("UPDATE saved_match SET schema_version = 0");
    });

    await evictDurableObject(stub);

    expect(await replayOf(room.id)).toBeNull();
    const hasChat = await runInDurableObject(stub, (instance, state) =>
      hasTable(state.storage.sql, "chat_messages"),
    );
    expect(hasChat).toBe(false);
    expect(await first.closed).toBe(4000);
    expect(await findRoom(env.DB, { code })).toBeNull();
    const seated = await env.DB.prepare("SELECT id FROM accounts WHERE room_id = ?")
      .bind(room.id)
      .all();
    expect(seated.results).toEqual([]);
    const late = await connect(room.id, player.account, tokenOf(ANN));
    expect(await late.closed).toBe(4000);
    const created = await sendAs(token, "create_room", { isPublic: false, size: 2 });
    expect(roomOfReply(created.reply).state).toBe("waiting");
  });

  it("exports its seed and action log to the people who run the site", async () => {
    const seats = await startMatch("replayed");
    const first = await connect("replayed", seats[1]);
    await first.next();
    first.send({ type: "end_turn", actionId: "a1", stateVersion: 1 });
    await first.next();
    const stored = await runInDurableObject(env.ROOMS.getByName("replayed"), (instance, state) =>
      state.storage.sql.exec("SELECT seed FROM saved_match").one(),
    );

    const response = await exports.default.fetch(
      "https://dawn-of-man.test/site/rooms/replayed/replay",
      { headers: { Authorization: `Bearer ${env.SITE_SECRET}` } },
    );

    expect(await response.json()).toMatchObject({
      schemaVersion: SAVE_SCHEMA_VERSION,
      seed: stored["seed"],
      actionLog: [{ actionId: "a1", action: { type: "end_turn", by: 1 } }],
    });
  });
});

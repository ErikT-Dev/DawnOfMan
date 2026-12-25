import { evictDurableObject, runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { turnDeadlineOf } from "../rules/turnDeadlineOf";
import { turnFreeTimeMsOf } from "../rules/turnFreeTimeMsOf";
import type { AccountId } from "../shared/AccountId";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { createRoomTables } from "./createRoomTables";
import { saveNewMatch } from "./saveNewMatch";
import { startRoomMatch } from "./startRoomMatch";
import { TIME_OUTS_PER_ALARM_RUN } from "./TIME_OUTS_PER_ALARM_RUN";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { roomConnectionRequest } from "./roomConnectionRequest";
import { SESSION_TOKEN_SCHEMA } from "./SESSION_TOKEN_SCHEMA";

const ANN = v.parse(ACCOUNT_ID_SCHEMA, "ann");
const BOB = v.parse(ACCOUNT_ID_SCHEMA, "bob");
const PLAYERS: ReadonlyArray<AccountId> = [ANN, BOB];
const SEED = 7;
const LATENESS_MS = 60_000;
const HOUR_MS = 3_600_000;
const CATCH_UP = { timeout: 10_000 };
const CLOCK_VIEW_SCHEMA = v.object({
  view: v.object({ clock: v.object({ deadline: v.number() }) }),
});
const REJECTED_SCHEMA = v.object({ type: v.literal("rejected") });

type Listener = {
  readonly received: unknown[];
  readonly send: (message: Readonly<Record<string, unknown>>) => void;
};

async function listenAs(name: string, account: AccountId): Promise<Listener> {
  const token = v.parse(SESSION_TOKEN_SCHEMA, `${account}-alarm-token`);
  const response = await env.ROOMS.getByName(name).fetch(roomConnectionRequest(account, token));
  const socket = response.webSocket;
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
    send: (message) => {
      socket.send(JSON.stringify({ protocolVersion: PROTOCOL_VERSION, token, ...message }));
    },
  };
}

type SavedMatchChange = {
  readonly startedAt: number;
  readonly isOver: boolean;
  readonly losesAlarm: boolean;
};

function firstDeadlineAfterStart(): number {
  return turnDeadlineOf(startRoomMatch(PLAYERS, SEED, 0).room.state) ?? 0;
}

function startTimeWithFirstDeadlinePassed(): number {
  return Date.now() - LATENESS_MS - firstDeadlineAfterStart();
}

async function replaceSavedMatch(name: string, change: SavedMatchChange): Promise<void> {
  const { setup, room } = startRoomMatch(PLAYERS, SEED, change.startedAt);
  const game = change.isOver ? { ...room.state, winners: [1 as const] } : room.state;
  const stub = env.ROOMS.getByName(name);
  await runInDurableObject(stub, async (instance, state) => {
    createRoomTables(state.storage.sql);
    state.storage.sql.exec("DELETE FROM saved_match");
    saveNewMatch(state.storage.sql, SEED, setup, { game, players: room.players });
    if (change.losesAlarm) {
      await state.storage.deleteAlarm();
    }
  });
  await evictDurableObject(stub);
}

function timeOutCountOf(sql: SqlStorage): number {
  const { made } = sql.exec("SELECT count(*) AS made FROM action_log").one();
  return Number(made);
}

async function alarmOf(name: string): Promise<number | null> {
  return runInDurableObject(env.ROOMS.getByName(name), async (instance, state) =>
    state.storage.getAlarm(),
  );
}

function accountOfSeat(seat: number): AccountId {
  const player = startRoomMatch(PLAYERS, SEED, 0).room.players.find((each) => each.seat === seat);
  return player?.account ?? ANN;
}

function lastStateVersionOf(listener: Listener): number {
  const VIEW_SCHEMA = v.object({ view: v.object({ stateVersion: v.number() }) });
  const views = listener.received.filter((message) => v.is(VIEW_SCHEMA, message));
  return v.parse(VIEW_SCHEMA, views.at(-1)).view.stateVersion;
}

const MALFORMED = { type: "rejected", reason: "malformed_message" };

describe("Room alarm", () => {
  it("sets its alarm at the running turn's deadline and moves it when the turn ends", async () => {
    const seats = await env.ROOMS.getByName("alarm-moves").startMatch(PLAYERS);
    const first = seats.find(({ seat }) => seat === 1)?.account ?? ANN;
    const listener = await listenAs("alarm-moves", first);
    await expect.poll(() => listener.received.length).toBe(1);
    const firstAlarm = await alarmOf("alarm-moves");

    listener.send({ type: "end_turn", actionId: "a1", stateVersion: 1 });
    await expect.poll(() => listener.received.length).toBe(3);
    const secondAlarm = await alarmOf("alarm-moves");

    expect(listener.received[0]).toMatchObject({
      view: { clock: { seat: 1, deadline: firstAlarm } },
    });
    expect(listener.received[2]).toMatchObject({
      view: { clock: { seat: 2, deadline: secondAlarm } },
    });
    expect(secondAlarm).not.toBe(firstAlarm);
  });

  it("ends a turn whose time ran out when its alarm runs and sends every player the next turn", async () => {
    await env.ROOMS.getByName("alarm-ends-turn").startMatch(PLAYERS);
    const ann = await listenAs("alarm-ends-turn", ANN);
    const bob = await listenAs("alarm-ends-turn", BOB);
    await replaceSavedMatch("alarm-ends-turn", {
      startedAt: startTimeWithFirstDeadlinePassed(),
      isOver: false,
      losesAlarm: false,
    });

    await runDurableObjectAlarm(env.ROOMS.getByName("alarm-ends-turn"));

    const nextTurn = { type: "view", view: { turn: 2, clock: { seat: 2 } } };
    await expect.poll(() => ann.received.at(-1)).toMatchObject(nextTurn);
    await expect.poll(() => bob.received.at(-1)).toMatchObject(nextTurn);
    const replay = await env.ROOMS.getByName("alarm-ends-turn").replay();
    expect(JSON.parse(replay ?? "null")).toMatchObject({
      actionLog: [{ actionId: "server:time-out-1-1", action: { type: "time_out", by: 1 } }],
    });
  });

  it("makes a late alarm's time-out at the turn's deadline, not at the time it runs", async () => {
    const startedAt = startTimeWithFirstDeadlinePassed();
    const deadline = startedAt + firstDeadlineAfterStart();
    await replaceSavedMatch("alarm-late", { startedAt, isOver: false, losesAlarm: false });

    await runDurableObjectAlarm(env.ROOMS.getByName("alarm-late"));
    const listener = await listenAs("alarm-late", ANN);

    await expect
      .poll(() => listener.received[0])
      .toMatchObject({
        view: { turn: 2, clock: { seat: 2, freeTimeEndsAt: deadline + turnFreeTimeMsOf(1) } },
      });
  });

  it("sets its alarm again after a restart between the deadline and the alarm", async () => {
    await env.ROOMS.getByName("alarm-restart").startMatch(PLAYERS);
    await replaceSavedMatch("alarm-restart", {
      startedAt: startTimeWithFirstDeadlinePassed(),
      isOver: false,
      losesAlarm: true,
    });

    await runDurableObjectAlarm(env.ROOMS.getByName("alarm-restart"));
    const listener = await listenAs("alarm-restart", ANN);
    const alarm = await alarmOf("alarm-restart");

    await expect
      .poll(() => listener.received[0])
      .toMatchObject({
        view: { turn: 2, clock: { seat: 2, deadline: alarm } },
      });
  });

  it("catches up a few time-outs per alarm run, with pauses, while nobody is connected", async () => {
    const stub = env.ROOMS.getByName("alarm-backlog");
    await stub.startMatch(PLAYERS);
    await replaceSavedMatch("alarm-backlog", {
      startedAt: Date.now() - 6 * HOUR_MS,
      isOver: false,
      losesAlarm: false,
    });

    const run = await runInDurableObject(stub, async (instance, state) => {
      const madeBefore = timeOutCountOf(state.storage.sql);
      const ranAt = Date.now();
      await instance.alarm();
      const alarm = (await state.storage.getAlarm()) ?? 0;
      return { made: timeOutCountOf(state.storage.sql) - madeBefore, pause: alarm - ranAt };
    });

    expect(run.made).toBe(TIME_OUTS_PER_ALARM_RUN);
    expect(run.pause).toBeGreaterThanOrEqual(5_000);
    expect(run.pause).toBeLessThan(10_000);
  });

  it("makes every overdue time-out when a player connects and sends them only the view of now", async () => {
    await env.ROOMS.getByName("alarm-backlog-connect").startMatch(PLAYERS);
    await replaceSavedMatch("alarm-backlog-connect", {
      startedAt: Date.now() - 6 * HOUR_MS,
      isOver: false,
      losesAlarm: false,
    });

    const listener = await listenAs("alarm-backlog-connect", ANN);

    await expect.poll(() => listener.received.length).toBeGreaterThan(0);
    const { view } = v.parse(CLOCK_VIEW_SCHEMA, listener.received[0]);
    expect(view.clock.deadline).toBeGreaterThan(Date.now());
    expect(listener.received).toHaveLength(1);
  });

  it("makes every overdue time-out before it answers a message", async () => {
    const stub = env.ROOMS.getByName("alarm-backlog-message");
    await stub.startMatch(PLAYERS);
    const listener = await listenAs("alarm-backlog-message", accountOfSeat(1));
    await replaceSavedMatch("alarm-backlog-message", {
      startedAt: Date.now() - 6 * HOUR_MS,
      isOver: false,
      losesAlarm: false,
    });

    listener.send({ type: "end_turn", actionId: "late", stateVersion: 1 });

    await expect
      .poll(() => listener.received.find((message) => v.is(REJECTED_SCHEMA, message)), CATCH_UP)
      .toMatchObject({ actionId: "late" });
    expect(await alarmOf("alarm-backlog-message")).toBeGreaterThan(Date.now());
  });

  it("sets no further alarm once the match is over and its room is gone", async () => {
    await env.ROOMS.getByName("alarm-match-over").startMatch(PLAYERS);
    const alarmWhilePlaying = await alarmOf("alarm-match-over");
    await replaceSavedMatch("alarm-match-over", {
      startedAt: Date.now(),
      isOver: true,
      losesAlarm: false,
    });

    await runDurableObjectAlarm(env.ROOMS.getByName("alarm-match-over"));

    expect(alarmWhilePlaying).not.toBeNull();
    expect(await alarmOf("alarm-match-over")).toBeNull();
  });

  it("rejects a time-out's action id sent before the time-out, then logs the time-out and goes on", async () => {
    await env.ROOMS.getByName("alarm-id-before").startMatch(PLAYERS);
    await replaceSavedMatch("alarm-id-before", {
      startedAt: Date.now(),
      isOver: false,
      losesAlarm: false,
    });
    const first = await listenAs("alarm-id-before", accountOfSeat(1));
    await expect.poll(() => first.received.length).toBe(1);

    first.send({ type: "end_turn", actionId: "server:time-out-1-1", stateVersion: 1 });
    await expect.poll(() => first.received[1]).toMatchObject(MALFORMED);
    await replaceSavedMatch("alarm-id-before", {
      startedAt: startTimeWithFirstDeadlinePassed(),
      isOver: false,
      losesAlarm: false,
    });
    await runDurableObjectAlarm(env.ROOMS.getByName("alarm-id-before"));

    const replay = await env.ROOMS.getByName("alarm-id-before").replay();
    expect(JSON.parse(replay ?? "null")).toMatchObject({
      actionLog: [{ actionId: "server:time-out-1-1", action: { type: "time_out", by: 1 } }],
    });
  });

  it("rejects a time-out's action id sent after the time-out and lets the next turn go on", async () => {
    await env.ROOMS.getByName("alarm-id-after").startMatch(PLAYERS);
    const first = await listenAs("alarm-id-after", accountOfSeat(1));
    const second = await listenAs("alarm-id-after", accountOfSeat(2));
    await replaceSavedMatch("alarm-id-after", {
      startedAt: startTimeWithFirstDeadlinePassed(),
      isOver: false,
      losesAlarm: false,
    });
    await runDurableObjectAlarm(env.ROOMS.getByName("alarm-id-after"));
    await expect.poll(() => second.received.at(-1)).toMatchObject({ view: { turn: 2 } });

    first.send({ type: "end_turn", actionId: "server:time-out-1-1", stateVersion: 1 });
    await expect.poll(() => first.received.at(-1)).toMatchObject(MALFORMED);
    second.send({ type: "end_turn", actionId: "b1", stateVersion: lastStateVersionOf(second) });

    await expect
      .poll(() => second.received.at(-1))
      .toMatchObject({ type: "view", view: { round: 2, turn: 1 } });
  });
});

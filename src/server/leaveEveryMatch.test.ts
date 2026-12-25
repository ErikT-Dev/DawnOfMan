import { env, exports } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { runDailyCleanup } from "./runDailyCleanup";
import { acceptAll } from "./testing/acceptAll";
import { closeWhileAway } from "./testing/closeWhileAway";
import { continueAll } from "./testing/continueAll";
import { recordsKept } from "./testing/recordsKept";
import { registerWithPassword } from "./testing/registerWithPassword";
import { rejectedReply } from "./testing/rejectedReply";
import { roomIdOf } from "./testing/roomIdOf";
import { roomOfReply } from "./testing/roomOfReply";
import { runningMatchOf } from "./testing/runningMatchOf";
import type { SavedGame } from "./testing/SavedGame";
import { savedGameOf } from "./testing/savedGameOf";
import { savedRoomRow } from "./testing/savedRoomRow";
import { savedStateOf } from "./testing/savedStateOf";
import { sendAs } from "./testing/sendAs";
import { setLastUse } from "./testing/setLastUse";
import { testRoomOf } from "./testing/testRoomOf";
import { unfinishedPlayersOf } from "./testing/unfinishedPlayersOf";
import { watchConsole } from "./testing/watchConsole";

const DAY_MS = 86_400_000;
const LOGGED_OUT = { type: "logged_out", protocolVersion: PROTOCOL_VERSION };

async function anotherMatchOf(tokens: ReadonlyArray<string>): Promise<SavedGame> {
  const [first = "", second = ""] = tokens;
  const created = await sendAs(first, "create_room", { isPublic: false, size: 2 });
  const { code } = roomOfReply(created.reply);
  await sendAs(second, "join_room", { code });
  await acceptAll(tokens);
  return { id: await roomIdOf(code), code, tokens };
}

async function savedAndRunningOf(
  names: readonly [string, string],
): Promise<{ readonly saved: SavedGame; readonly running: SavedGame }> {
  const saved = await savedGameOf(names);
  const running = await anotherMatchOf(saved.tokens);
  return { saved, running };
}

async function accountExists(username: string): Promise<boolean> {
  const row = await env.DB.prepare("SELECT 1 FROM accounts WHERE username = ?")
    .bind(username)
    .first();
  return row !== null;
}

async function loseUseOf(names: ReadonlyArray<string>): Promise<void> {
  for (const name of names) {
    await setLastUse(name, Date.now() - 90 * DAY_MS);
  }
}

async function replaysOf(id: string): Promise<unknown> {
  return env.DB.prepare("SELECT count(*) AS kept FROM replays WHERE room_id = ?")
    .bind(id)
    .first("kept");
}

async function whileRoomsAreAway(act: () => Promise<void>): Promise<void> {
  const failing = vi.spyOn(env.ROOMS, "getByName").mockImplementation(() => {
    throw new Error("away");
  });
  try {
    await act();
  } finally {
    failing.mockRestore();
  }
}

async function roomMessagesOf(code: string, token: string): Promise<ReadonlyArray<string>> {
  const { webSocket: socket } = await exports.default.fetch(
    `https://dawn-of-man.test/api/rooms/${code}/connect`,
    { headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": `dawn-of-man, ${token}` } },
  );
  if (socket === null) {
    throw new Error("the room did not open a connection");
  }
  const received: string[] = [];
  socket.addEventListener("message", (event) => {
    received.push(String(event.data));
  });
  socket.accept();
  await expect.poll(() => received.length).toBeGreaterThan(0);
  return received;
}

describe("a guest who logs out", () => {
  it("leaves their running match and their saved game, and the last other player wins both", async () => {
    const { saved, running } = await savedAndRunningOf(["OutStays", "OutGoes"]);

    expect((await sendAs(running.tokens[1] ?? "", "log_out")).reply).toEqual(LOGGED_OUT);

    expect(await savedRoomRow(running.id)).toMatchObject({ state: "ended", players: 1 });
    expect((await savedStateOf(running.id)).game.winners).toHaveLength(1);
    expect(await savedRoomRow(saved.id)).toBeNull();
    expect(await replaysOf(saved.id)).toBe(1);
    expect((await sendAs(saved.tokens[0] ?? "", "open_site")).reply).toMatchObject({
      view: { savedGames: [], room: { state: "ended" } },
    });
  });

  it("is seen to go by those who play on", async () => {
    const match = await runningMatchOf(["SeesOut1", "SeesOut2", "SeesOut3"]);
    const received = await roomMessagesOf(match.code, match.tokens[0] ?? "");

    await sendAs(match.tokens[1] ?? "", "log_out");

    expect(await savedRoomRow(match.id)).toMatchObject({ state: "running", players: 2, inRoom: 2 });
    await expect
      .poll(() => received.filter((message) => message.includes('"hasLeft":true')))
      .not.toEqual([]);
    const roomMessages = received.filter((message) => message.includes('"matchPlayers"'));
    expect(roomMessages.at(-1)).toMatch(/"players":\[(?:(?!SeesOut2)[^\]])*\]/u);
  });

  it("leaves the saved game they wait in to continue", async () => {
    const game = await savedGameOf(["OutWaits1", "OutWaits2", "OutWaits3"]);
    await continueAll(game);

    expect((await sendAs(game.tokens[2] ?? "", "log_out")).reply).toEqual(LOGGED_OUT);

    expect(await savedRoomRow(game.id)).toMatchObject({ state: "waiting", size: 2, players: 2 });
    expect(await unfinishedPlayersOf(game.id)).toEqual(["OutWaits1", "OutWaits2"]);
  });

  it("stays logged in while their match cannot be left, and can try again", async () => {
    const match = await runningMatchOf(["OutTries1", "OutTries2", "OutTries3"]);
    const token = match.tokens[1] ?? "";
    watchConsole();

    await whileRoomsAreAway(async () => {
      expect((await sendAs(token, "log_out")).reply).toEqual(rejectedReply("not_saved"));
    });

    expect((await sendAs(token, "open_site")).reply).toMatchObject({
      view: { room: { code: match.code } },
    });
    expect((await sendAs(token, "log_out")).reply).toEqual(LOGGED_OUT);
    expect(await unfinishedPlayersOf(match.id)).toEqual(["OutTries1", "OutTries3"]);
  });
});

describe("a registered user", () => {
  it("keeps their running match and saved game when they log out", async () => {
    const { saved, running } = await savedAndRunningOf(["KeepsAll1", "KeepsAll2"]);
    await registerWithPassword("KeepsAll2");

    expect((await sendAs(running.tokens[1] ?? "", "log_out")).reply).toEqual(LOGGED_OUT);

    expect(await savedRoomRow(running.id)).toMatchObject({ state: "running", players: 2 });
    expect(await unfinishedPlayersOf(saved.id)).toEqual(["KeepsAll1", "KeepsAll2"]);
  });

  it("leaves every match by deleting their account", async () => {
    const { saved, running } = await savedAndRunningOf(["EndsAll1", "EndsAll2"]);
    const password = await registerWithPassword("EndsAll2");

    const { reply } = await sendAs(running.tokens[1] ?? "", "delete_account", { password });

    expect(reply).toEqual(LOGGED_OUT);
    expect(await accountExists("EndsAll2")).toBe(false);
    expect(await savedRoomRow(running.id)).toMatchObject({ state: "ended", players: 1 });
    expect(await savedRoomRow(saved.id)).toBeNull();
    expect(await replaysOf(saved.id)).toBe(1);
  });

  it("keeps their account while a match of theirs cannot be left", async () => {
    const game = await savedGameOf(["DelTries1", "DelTries2", "DelTries3"]);
    const token = game.tokens[1] ?? "";
    const password = await registerWithPassword("DelTries2");
    watchConsole();

    await whileRoomsAreAway(async () => {
      const { reply } = await sendAs(token, "delete_account", { password });
      expect(reply).toEqual(rejectedReply("not_saved"));
    });

    expect(await unfinishedPlayersOf(game.id)).toHaveLength(3);
    expect((await sendAs(token, "delete_account", { password })).reply).toEqual(LOGGED_OUT);
    expect(await unfinishedPlayersOf(game.id)).toEqual(["DelTries1", "DelTries3"]);
  });

  it("ends a test match without a winner by deleting their account", async () => {
    const { id, token } = await testRoomOf("DelBots", 3);
    const password = await registerWithPassword("DelBots");

    expect((await sendAs(token, "delete_account", { password })).reply).toEqual(LOGGED_OUT);

    expect(await accountExists("DelBots")).toBe(false);
    expect(await savedRoomRow(id)).toBeNull();
  });
});

describe("guests the daily cleanup deletes", () => {
  it("leave their match together, so nobody wins it", async () => {
    const running = await runningMatchOf(["Unused1", "Unused2"]);
    const saved = await savedGameOf(["Unused3", "Unused4"]);
    const recordsBefore = await recordsKept();
    await loseUseOf(["Unused1", "Unused2", "Unused3", "Unused4"]);

    await runDailyCleanup(env, Date.now());

    for (const { id } of [running, saved]) {
      expect(await savedRoomRow(id)).toBeNull();
      expect(await env.ROOMS.getByName(id).replay()).toContain('"server:leave-1-2"');
    }
    expect(await recordsKept()).toBe(recordsBefore);
    expect(await accountExists("Unused1")).toBe(false);
    expect(await accountExists("Unused4")).toBe(false);
  });

  it("leave the match to those who still use the site", async () => {
    const game = await savedGameOf(["StillUsed1", "Unused5", "StillUsed2"]);
    await loseUseOf(["Unused5"]);

    await runDailyCleanup(env, Date.now());

    expect(await accountExists("Unused5")).toBe(false);
    expect(await savedRoomRow(game.id)).toMatchObject({ state: "saved" });
    expect(await unfinishedPlayersOf(game.id)).toEqual(["StillUsed1", "StillUsed2"]);
    await continueAll({ code: game.code, tokens: [game.tokens[0] ?? "", game.tokens[2] ?? ""] });
    expect(await savedRoomRow(game.id)).toMatchObject({ state: "waiting", size: 2, players: 2 });
  });

  it("wait for the next run when their match cannot be reached, and the others go", async () => {
    const game = await savedGameOf(["NextRun1", "NextRun2"]);
    const idle = await savedGameOf(["GoesNow1", "GoesNow2"]);
    await loseUseOf(["NextRun1", "NextRun2", "GoesNow1", "GoesNow2"]);
    const linesLogged = watchConsole();
    const getRoom = env.ROOMS.getByName.bind(env.ROOMS);
    const failing = vi.spyOn(env.ROOMS, "getByName").mockImplementation((name) => {
      if (name === game.id) {
        throw new Error("away");
      }
      return getRoom(name);
    });

    await runDailyCleanup(env, Date.now());
    failing.mockRestore();

    expect(linesLogged()).toHaveLength(1);
    expect(await savedRoomRow(idle.id)).toBeNull();
    expect(await accountExists("GoesNow1")).toBe(false);
    expect(await accountExists("NextRun1")).toBe(true);
    expect(await unfinishedPlayersOf(game.id)).toEqual(["NextRun1", "NextRun2"]);

    await runDailyCleanup(env, Date.now());
    expect(await accountExists("NextRun1")).toBe(false);
    expect(await savedRoomRow(game.id)).toBeNull();
  });

  it("are deleted too when they logged out while the old code kept their seat", async () => {
    const match = await runningMatchOf(["OldSeat1", "OldSeat2", "OldSeat3"]);
    await closeWhileAway(match.id);
    await env.DB.batch([
      env.DB.prepare("UPDATE accounts SET last_used_at = 1 WHERE username = 'OldSeat2'"),
      env.DB.prepare(
        "DELETE FROM logins WHERE account_id = (SELECT id FROM accounts WHERE username = 'OldSeat2')",
      ),
    ]);

    await runDailyCleanup(env, Date.now());

    expect(await accountExists("OldSeat2")).toBe(false);
    expect(await unfinishedPlayersOf(match.id)).toEqual(["OldSeat1", "OldSeat3"]);
  });
});

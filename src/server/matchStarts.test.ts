import { env, exports } from "cloudflare:workers";
import { afterEach, describe, expect, it } from "vitest";
import { findRoom } from "./findRoom";
import { claimRematch } from "./claimRematch";
import { runDailyCleanup } from "./runDailyCleanup";
import { siteMatchesPerDayOf } from "./siteMatchesPerDayOf";
import { acceptAll } from "./testing/acceptAll";
import { noteStartsToday } from "./testing/noteStartsToday";
import { makeGuestToken } from "./testing/makeGuestToken";
import { playersIn } from "./testing/playersIn";
import { roomIdOf } from "./testing/roomIdOf";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { waitingRoom } from "./testing/waitingRoom";

const DAY_MS = 86_400_000;
const MATCH_START_LIMIT = 4007;

async function roomWith(token: string): Promise<ReturnType<typeof roomOfReply>> {
  return roomOfReply((await sendAs(token, "open_site")).reply);
}

async function startsNoted(): Promise<number | null> {
  return env.DB.prepare("SELECT count(*) AS noted FROM match_starts").first<number>("noted");
}

async function connectionOf(
  code: string,
  token: string,
): Promise<{ readonly closed: Promise<number> }> {
  const { webSocket } = await exports.default.fetch(
    `https://dawn-of-man.test/api/rooms/${code}/connect`,
    { headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": `dawn-of-man, ${token}` } },
  );
  const closed = new Promise<number>((resolve) => {
    webSocket?.addEventListener("close", (event) => {
      resolve(event.code);
    });
  });
  webSocket?.accept();
  return { closed };
}

afterEach(async () => {
  await env.DB.prepare("DELETE FROM match_starts").run();
});

describe("the matches of the day on the site", () => {
  it("gives the last one to only one of two rooms, and the other keeps its players", async () => {
    await noteStartsToday(49, null);
    const rooms = await Promise.all([
      waitingRoom(2, ["Last1", "Last2"]),
      waitingRoom(2, ["Last3", "Last4"]),
    ]);
    await Promise.all(rooms.map(async (tokens) => acceptAll(tokens.slice(0, 1))));

    const answers = await Promise.all(
      rooms.map(async ([, last = ""]) => sendAs(last, "answer_start", { answer: "yes" })),
    );

    expect(answers.map(({ status }) => status)).toEqual([200, 200]);
    const views = await Promise.all(rooms.map(async ([first = ""]) => roomWith(first)));
    expect(views.map(({ state }) => state).sort()).toEqual(["running", "waiting"]);
    expect(views.map(({ players }) => players.length)).toEqual([2, 2]);
    expect(await startsNoted()).toBe(50);
  });

  it("notes a start once when the last yes comes twice", async () => {
    const [first = "", last = ""] = await waitingRoom(2, ["Double1", "Double2"]);
    await acceptAll([first]);

    await Promise.all([acceptAll([last]), acceptAll([last])]);

    expect((await roomWith(last)).state).toBe("running");
    expect(await startsNoted()).toBe(1);
  });

  it("refuses to claim a rematch once they are used up, and changes nothing", async () => {
    const [first = ""] = await waitingRoom(2, ["Claim1", "Claim2"]);
    const { code } = await roomWith(first);
    await env.DB.prepare("UPDATE rooms SET state = 'ended', ended_at = ?1 WHERE code = ?2")
      .bind(Date.now(), code)
      .run();
    const room = await findRoom(env.DB, { code });
    if (room === null) {
      throw new Error("the room is gone");
    }
    await noteStartsToday(50, null);

    expect(await claimRematch(env, room, Date.now())).toBe(false);

    expect(await findRoom(env.DB, { code })).toEqual(room);
    expect(await startsNoted()).toBe(50);
  });

  it("are forgotten by the daily cleanup once their day is over", async () => {
    await noteStartsToday(1, null);
    await runDailyCleanup(env, Date.now());
    expect(await startsNoted()).toBe(1);

    await runDailyCleanup(env, Date.now() + DAY_MS);
    expect(await startsNoted()).toBe(0);
  });

  it("are 50 unless the setting is a positive whole number", () => {
    const settings = ["", "many", "0", "-5", "2.5", "70"];
    expect(settings.map((value) => siteMatchesPerDayOf({ SITE_MATCHES_PER_DAY: value }))).toEqual([
      50, 50, 50, 50, 50, 70,
    ]);
    expect(siteMatchesPerDayOf({})).toBe(50);
  });
});

describe("a room that fills at a daily limit", () => {
  it("tells a player with 10 starts why they are removed, without a rejoin wait", async () => {
    const [limited = ""] = await waitingRoom(3, ["Limit1", "Limit2"]);
    const { code } = await roomWith(limited);
    const { closed } = await connectionOf(code, limited);
    await noteStartsToday(10, "Limit1");

    await sendAs(await makeGuestToken("Limit3"), "join_room", { code });

    expect(await closed).toBe(MATCH_START_LIMIT);
    expect(await playersIn(code)).toEqual(["Limit2", "Limit3"]);
    expect(await findRoom(env.DB, { code })).toMatchObject({ askedAt: null, isHeldBack: false });
    const { results } = await env.DB.prepare("SELECT * FROM rejoin_waits").all();
    expect(results).toEqual([]);
  });

  it("is held back by the site's 50 matches until its players change", async () => {
    await noteStartsToday(50, null);
    const [first = "", second = ""] = await waitingRoom(2, ["Held1", "Held2"]);
    const { reply } = await sendAs(first, "open_site");
    expect(reply).toMatchObject({
      view: { room: { startQuestionEndsAt: null, isHeldBack: true } },
    });
    const { code } = roomOfReply(reply);
    await env.DB.prepare("DELETE FROM match_starts").run();

    await env.ROOMS.getByName(await roomIdOf(code)).refresh();
    expect(await findRoom(env.DB, { code })).toMatchObject({ askedAt: null, isHeldBack: true });

    await sendAs(second, "leave_room", { code });
    await sendAs(second, "join_room", { code });
    const { askedAt = null, isHeldBack } = (await findRoom(env.DB, { code })) ?? {};
    expect([askedAt === null, isHeldBack]).toEqual([false, false]);
  });
});

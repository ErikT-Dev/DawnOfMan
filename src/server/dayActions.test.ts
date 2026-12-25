import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { afterEach, describe, expect, it } from "vitest";
import { actionsPerDayOf } from "./actionsPerDayOf";
import { endOfUtcDay } from "./endOfUtcDay";
import { runDailyCleanup } from "./runDailyCleanup";
import { acceptAll } from "./testing/acceptAll";
import { accountIdOf } from "./testing/accountIdOf";
import { closeWhileAway } from "./testing/closeWhileAway";
import { continueAll } from "./testing/continueAll";
import { databaseRows } from "./testing/databaseRows";
import { playersIn } from "./testing/playersIn";
import { rejectedReply } from "./testing/rejectedReply";
import { runningMatchOf } from "./testing/runningMatchOf";
import { savedStateOf } from "./testing/savedStateOf";
import { sendAs } from "./testing/sendAs";

const DAY_MS = 86_400_000;
const DAILY_LIMIT = 4008;

async function changeSavedState(id: string, change: string, value: string): Promise<void> {
  await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
    storage.sql.exec(`UPDATE saved_match SET state = ${change}`, value);
  });
  await evictDurableObject(env.ROOMS.getByName(id));
}

async function giveActions(id: string, name: string, count: number): Promise<void> {
  const dayActions = {
    dayEndsAt: endOfUtcDay(Date.now()),
    actions: { [await accountIdOf(name)]: count },
  };
  await changeSavedState(
    id,
    "json_set(state, '$.dayActions', json(?))",
    JSON.stringify(dayActions),
  );
}

async function actionsNoted(): Promise<ReadonlyArray<unknown>> {
  const { results } = await env.DB.prepare("SELECT actions FROM day_actions").all();
  return results.map(({ actions }): unknown => JSON.parse(String(actions)));
}

async function noteActions(name: string, count: number): Promise<void> {
  await env.DB.prepare("UPDATE day_actions SET actions = ?")
    .bind(JSON.stringify({ [await accountIdOf(name)]: count }))
    .run();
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
  await env.DB.prepare("DELETE FROM day_actions").run();
});

describe("the actions of the day", () => {
  it("are 2,000 unless the setting is a positive whole number", () => {
    const settings = ["", "many", "0", "-5", "2.5", "70"];
    expect(settings.map((value) => actionsPerDayOf({ ACTIONS_PER_DAY: value }))).toEqual([
      2000, 2000, 2000, 2000, 2000, 70,
    ]);
    expect(actionsPerDayOf(env)).toBe(2000);
  });

  it("are noted when a match closes and keep a player at the limit out of it", async () => {
    const game = await runningMatchOf(["Used1", "Used2"]);
    await giveActions(game.id, "Used1", 2000);
    await closeWhileAway(game.id);
    expect(await actionsNoted()).toEqual([{ [await accountIdOf("Used1")]: 2000 }]);
    const [limited = ""] = game.tokens;
    const before = await databaseRows();

    for (const type of ["continue_game", "join_room"]) {
      expect((await sendAs(limited, type, { code: game.code })).reply).toEqual(
        rejectedReply("daily_limit_reached"),
      );
    }

    expect(await databaseRows()).toEqual(before);
  });

  it("are checked again when a saved game fills, and go on counting in it", async () => {
    const game = await runningMatchOf(["Fills1", "Fills2"]);
    await giveActions(game.id, "Fills1", 1500);
    await closeWhileAway(game.id);
    const [limited = "", other = ""] = game.tokens;
    await sendAs(limited, "continue_game", { code: game.code });
    const { closed } = await connectionOf(game.code, limited);
    await noteActions("Fills1", 2000);

    await sendAs(other, "continue_game", { code: game.code });

    expect(await closed).toBe(DAILY_LIMIT);
    expect(await playersIn(game.code)).toEqual(["Fills2"]);
    await noteActions("Fills1", 1600);
    await continueAll({ code: game.code, tokens: [limited] });
    await acceptAll(game.tokens);
    expect((await savedStateOf(game.id)).dayActions?.actions).toEqual({
      [await accountIdOf("Fills1")]: 1600,
    });
  });

  it("are noted when a player leaves a running match", async () => {
    const { id, code, tokens } = await runningMatchOf(["Goes1", "Goes2", "Goes3"]);
    await giveActions(id, "Goes1", 7);

    await sendAs(tokens[0] ?? "", "leave_match", { code });

    expect(await actionsNoted()).toEqual([{ [await accountIdOf("Goes1")]: 7 }]);
  });

  it("start from 0 in a match saved before they were counted", async () => {
    const { id } = await runningMatchOf(["Before1", "Before2"]);
    await changeSavedState(id, "json_remove(state, ?)", "$.dayActions");
    expect((await savedStateOf(id)).dayActions).toBeUndefined();

    await closeWhileAway(id);

    expect((await savedStateOf(id)).dayActions?.actions).toEqual({});
    expect(await actionsNoted()).toEqual([]);
  });

  it("are forgotten by the daily cleanup once their day is over", async () => {
    const { id } = await runningMatchOf(["Clean1", "Clean2"]);
    await giveActions(id, "Clean1", 3);
    await closeWhileAway(id);

    await runDailyCleanup(env, Date.now());
    expect(await actionsNoted()).toHaveLength(1);
    await runDailyCleanup(env, Date.now() + DAY_MS);
    expect(await actionsNoted()).toEqual([]);
  });
});

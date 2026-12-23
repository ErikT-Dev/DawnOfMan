import { env } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { DAY_MS } from "./DAY_MS";
import { endOfUtcDay } from "./endOfUtcDay";
import { databaseRows } from "./testing/databaseRows";
import { lastUseOf } from "./testing/lastUseOf";
import { makeGuestToken } from "./testing/makeGuestToken";
import { rejectedReply } from "./testing/rejectedReply";
import { sendAs } from "./testing/sendAs";
import { setLastUse } from "./testing/setLastUse";

const MIGRATIONS_SCHEMA = v.array(v.object({ name: v.string(), queries: v.array(v.string()) }));
const MINUTE_MS = 60_000;

function fillOfLogins(): string {
  const migrations = v.parse(MIGRATIONS_SCHEMA, Reflect.get(env, "TEST_MIGRATIONS"));
  const fill = migrations
    .find(({ name }) => name === "0003_logins.sql")
    ?.queries.find((query) => query.trimStart().startsWith("INSERT INTO logins"));
  if (fill === undefined) {
    throw new Error("the migration does not fill the logins");
  }
  return fill;
}

describe("staying logged in", () => {
  it("notes a new login as used until the end of today", async () => {
    await makeGuestToken("Newcomer");

    expect(await lastUseOf("Newcomer")).toBe(endOfUtcDay(Date.now()));
  });

  it("notes a use on a later day and goes on", async () => {
    const token = await makeGuestToken("Returner");
    await setLastUse("Returner", Date.now() - 90 * DAY_MS + MINUTE_MS);

    const { reply } = await sendAs(token, "open_site");

    expect(reply).toMatchObject({ type: "site_view", view: { username: "Returner" } });
    expect(await lastUseOf("Returner")).toBe(endOfUtcDay(Date.now()));
  });

  it("writes nothing for a second use on the same day", async () => {
    const token = await makeGuestToken("Daily");
    const before = await databaseRows();

    await sendAs(token, "open_site");

    expect(await databaseRows()).toEqual(before);
  });

  it("refuses a login unused for 90 days and changes nothing", async () => {
    const token = await makeGuestToken("Sleeper");
    await setLastUse("Sleeper", Date.now() - 90 * DAY_MS);
    const before = await databaseRows();

    const { reply } = await sendAs(token, "create_room", { isPublic: false, size: 2 });

    expect(reply).toEqual(rejectedReply("not_logged_in"));
    expect(await databaseRows()).toEqual(before);
  });
});

describe("the migration to logins", () => {
  it("keeps the guests made before it logged in", async () => {
    const token = await makeGuestToken("Pioneer");
    await env.DB.prepare("DELETE FROM logins").run();

    await env.DB.prepare(fillOfLogins()).run();

    expect((await sendAs(token, "open_site")).reply).toMatchObject({
      type: "site_view",
      view: { username: "Pioneer" },
    });
    expect(await lastUseOf("Pioneer")).toBe(endOfUtcDay(Date.now()));
  });
});

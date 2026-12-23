import { env } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";
import { runDailyCleanup } from "./runDailyCleanup";
import { databaseRows } from "./testing/databaseRows";
import { insertGuestOfOldCode } from "./testing/insertGuestOfOldCode";
import { logInAs } from "./testing/logInAs";
import { makeGuestToken } from "./testing/makeGuestToken";
import { registeredToken } from "./testing/registeredToken";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { setLastUse } from "./testing/setLastUse";
import { waitingRoom } from "./testing/waitingRoom";

const DAY = 86_400_000;

async function namesFrom(query: string): Promise<ReadonlyArray<unknown>> {
  const { results } = await env.DB.prepare(query).all();
  return results.map(({ username }) => username);
}

async function countIn(table: string): Promise<number | null> {
  return env.DB.prepare(`SELECT COUNT(*) AS found FROM ${table}`).first<number>("found");
}

describe("the daily cleanup", () => {
  it("deletes guests unused for 90 days, logged in or out, and empties their waiting rooms", async () => {
    const now = Date.now();
    const [, , staying = ""] = await waitingRoom(3, ["Old1", "Old2", "Staying"]);
    await waitingRoom(2, ["OldAlone"]);
    await sendAs(await makeGuestToken("OldGone"), "log_out");
    await sendAs(await makeGuestToken("NewGone"), "log_out");
    await makeGuestToken("Recent");
    await registeredToken("Member", { email: "member@example.com" });
    for (const name of ["Old1", "Old2", "OldAlone", "Member"]) {
      await setLastUse(name, now - 90 * DAY);
    }
    await setLastUse("Recent", now - 90 * DAY + 60_000);
    await env.DB.prepare("UPDATE accounts SET last_used_at = ? WHERE username = 'OldGone'")
      .bind(now - 90 * DAY)
      .run();

    await runDailyCleanup(env.DB, now);

    expect(await namesFrom("SELECT username FROM accounts ORDER BY username")).toEqual([
      "Member",
      "NewGone",
      "Recent",
      "Staying",
    ]);
    expect(
      await namesFrom(
        "SELECT username FROM logins JOIN accounts ON accounts.id = account_id ORDER BY username",
      ),
    ).toEqual(["Recent", "Staying"]);
    expect(roomOfReply((await sendAs(staying, "open_site")).reply).players).toEqual(["Staying"]);
    expect(await countIn("rooms")).toBe(1);
  });

  it("deletes a guest made by the old code 90 days after they were made", async () => {
    const madeAt = Date.now();
    await insertGuestOfOldCode("OldCodeGuest", madeAt);
    const named = "SELECT username FROM accounts WHERE username = 'OldCodeGuest'";

    await runDailyCleanup(env.DB, madeAt + 89 * DAY);
    expect(await namesFrom(named)).toEqual(["OldCodeGuest"]);

    await runDailyCleanup(env.DB, madeAt + 91 * DAY);
    expect(await namesFrom(named)).toEqual([]);
  });

  it("deletes links, failed logins and email counts only once they are out of use", async () => {
    const token = await registeredToken("Tidy", { email: "tidy@example.com" });
    await sendAs(token, "resend_confirmation");
    await logInAs("no such name", "wrong-password");
    const before = await databaseRows();

    await runDailyCleanup(env.DB, Date.now());
    expect(await databaseRows()).toEqual(before);

    await runDailyCleanup(env.DB, Date.now() + DAY + 1);
    expect(await countIn("email_links")).toBe(0);
    expect(await countIn("failed_logins")).toBe(0);
    expect(await countIn("sent_emails")).toBe(0);
  });

  it("deletes username and icon changes once they are 7 days old", async () => {
    const token = await makeGuestToken("Changer");
    await sendAs(token, "change_username", { username: "Changed" });
    const now = Date.now();

    await runDailyCleanup(env.DB, now + 7 * DAY - 60_000);
    expect(await countIn("profile_changes")).toBe(1);

    await runDailyCleanup(env.DB, now + 7 * DAY);
    expect(await countIn("profile_changes")).toBe(0);
  });

  it("reads no whole table", async () => {
    const prepare = vi.spyOn(env.DB, "prepare");
    await runDailyCleanup(env.DB, Date.now());
    const queries = prepare.mock.calls.map(([query]) => query);
    prepare.mockRestore();

    const steps: string[] = [];
    for (const query of queries) {
      const values = query.includes("?1") ? [1] : [];
      const plan = await env.DB.prepare(`EXPLAIN QUERY PLAN ${query}`)
        .bind(...values)
        .all();
      steps.push(...plan.results.map(({ detail }) => String(detail)));
    }

    expect(steps.some((step) => step.includes("logins_by_last_use"))).toBe(true);
    expect(steps.some((step) => step.includes("accounts_without_recorded_login"))).toBe(true);
    const scans = steps.filter((step) =>
      /^SCAN (?:accounts|rooms|logins|failed_logins|email_links|sent_emails)\b/u.test(step),
    );
    expect(scans).toEqual([]);
  });
});

import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { databaseRows } from "./testing/databaseRows";
import { logInAs } from "./testing/logInAs";
import { makeGuestToken } from "./testing/makeGuestToken";
import { rejectedReply } from "./testing/rejectedReply";
import { sendAs } from "./testing/sendAs";
import { signUpAs } from "./testing/signUpAs";
import { tokenOfReply } from "./testing/tokenOfReply";

const PASSWORD = "hunter-gatherer";
const WRONG = "wrong-password";
const MINUTE_MS = 60_000;

async function failTimes(name: string, times: number): Promise<void> {
  for (let failure = 0; failure < times; failure += 1) {
    await logInAs(name, WRONG, { humanCheck: crypto.randomUUID() });
  }
}

async function letTimePass(minutes: number): Promise<void> {
  await env.DB.prepare("UPDATE failed_logins SET failed_at = failed_at - ?")
    .bind(minutes * MINUTE_MS)
    .run();
}

async function failureCount(): Promise<unknown> {
  return env.DB.prepare("SELECT COUNT(*) AS count FROM failed_logins").first("count");
}

describe("logging in", () => {
  it("gives a new token each time and keeps the earlier logins", async () => {
    const first = tokenOfReply((await signUpAs("Regular")).reply);

    const { status, reply } = await logInAs("regular", PASSWORD);

    const second = tokenOfReply(reply);
    expect(status).toBe(200);
    expect(reply).toMatchObject({
      type: "logged_in",
      view: { username: "Regular", isRegistered: true, room: null },
    });
    expect(second).not.toBe(first);
    expect((await sendAs(first, "open_site")).reply).toMatchObject({ type: "site_view" });
    expect((await sendAs(second, "open_site")).reply).toMatchObject({ type: "site_view" });
  });

  it("finds the account by its address however it is written", async () => {
    await signUpAs("Mailer", { email: "mail.er@gmail.com" });

    const { reply } = await logInAs("Mailer+x@googlemail.com", PASSWORD);

    expect(reply).toMatchObject({ type: "logged_in", view: { username: "Mailer" } });
  });

  it("shows the room the player is in", async () => {
    const token = tokenOfReply((await signUpAs("Roomer")).reply);
    await sendAs(token, "create_room", { isPublic: false, size: 2 });

    const { reply } = await logInAs("Roomer", PASSWORD);

    expect(reply).toMatchObject({ view: { room: { players: ["Roomer"], state: "waiting" } } });
  });
});

describe("a login that fails", () => {
  it("gives the same answer for a wrong password, no account and a guest", async () => {
    await signUpAs("Real");
    await makeGuestToken("Guest");

    const answers = await Promise.all([
      logInAs("Real", WRONG),
      logInAs("Real@example.com", WRONG),
      logInAs("Nobody", PASSWORD),
      logInAs("nobody@example.com", PASSWORD),
      logInAs("Guest", PASSWORD),
      logInAs("", ""),
    ]);

    for (const { status, reply } of answers) {
      expect(status).toBe(400);
      expect(reply).toEqual(rejectedReply("login_failed"));
    }
  });

  it.each([
    ["no password", { password: undefined }],
    ["a name that is not text", { usernameOrEmail: 7 }],
    ["a human check that is not text", { humanCheck: true }],
  ])("answers %s as malformed and changes nothing", async (situation, fields) => {
    const before = await databaseRows();

    const { reply } = await logInAs("Real", PASSWORD, fields);

    expect(reply).toEqual(rejectedReply("malformed_message"));
    expect(await databaseRows()).toEqual(before);
  });

  it("keeps no name or address that was typed", async () => {
    await logInAs("typed@example.com", WRONG);

    expect(JSON.stringify(await databaseRows())).not.toContain("typed@example.com");
  });
});

describe("the human check after failed logins", () => {
  it("counts the username and the address of one account together", async () => {
    await signUpAs("Counted");
    await failTimes("Counted", 2);
    await failTimes("counted@example.com", 1);

    expect((await logInAs("Counted", PASSWORD)).reply).toEqual(rejectedReply("human_check_failed"));
    expect(
      (await logInAs("Counted", PASSWORD, { humanCheck: crypto.randomUUID() })).reply,
    ).toMatchObject({ type: "logged_in" });
    expect((await logInAs("Counted", PASSWORD)).reply).toMatchObject({ type: "logged_in" });
  });

  it("lets no more than 3 tries through when many arrive at once", async () => {
    await signUpAs("Rushed");

    const answers = await Promise.all(
      Array.from({ length: 8 }, async () => logInAs("Rushed", WRONG)),
    );

    const failed = answers.filter(
      ({ reply }) => JSON.stringify(reply) === JSON.stringify(rejectedReply("login_failed")),
    );
    expect(failed).toHaveLength(3);
  });

  it("stays until 15 minutes after the latest failure, also when failures are far apart", async () => {
    await signUpAs("Patient");
    await failTimes("Patient", 3);
    await letTimePass(14);
    await failTimes("Patient", 1);
    await letTimePass(14);

    expect((await logInAs("Patient", PASSWORD)).reply).toEqual(rejectedReply("human_check_failed"));
    await letTimePass(1);
    expect((await logInAs("Patient", PASSWORD)).reply).toMatchObject({ type: "logged_in" });
  });

  it("is not asked for 3 failures that are not within 15 minutes", async () => {
    await signUpAs("Slow");
    await failTimes("Slow", 2);
    await letTimePass(15);
    await failTimes("Slow", 1);

    expect((await logInAs("Slow", PASSWORD)).reply).toMatchObject({ type: "logged_in" });
  });

  it("counts no failure when the check is refused", async () => {
    await signUpAs("Refuser");
    await failTimes("Refuser", 3);
    const before = await failureCount();

    const { reply } = await logInAs("Refuser", WRONG, { humanCheck: "refused" });

    expect(reply).toEqual(rejectedReply("human_check_failed"));
    expect(await failureCount()).toBe(before);
  });
});

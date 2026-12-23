import { env } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { ACCOUNT_COLUMNS } from "./ACCOUNT_COLUMNS";
import { ACCOUNT_ROW_SCHEMA } from "./ACCOUNT_ROW_SCHEMA";
import { createRoom } from "./createRoom";
import { joinRoom } from "./joinRoom";
import type { StoredAccount } from "./StoredAccount";
import { databaseRows } from "./testing/databaseRows";
import { givePassword } from "./testing/givePassword";
import { logInAs } from "./testing/logInAs";
import { makeGuestToken } from "./testing/makeGuestToken";
import { registeredToken } from "./testing/registeredToken";
import { rejectedReply } from "./testing/rejectedReply";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { sendSiteIntent } from "./testing/sendSiteIntent";
import { waitingRoom } from "./testing/waitingRoom";

const LOGGED_OUT = { type: "logged_out", protocolVersion: PROTOCOL_VERSION };

async function register(username: string): Promise<string> {
  await env.DB.prepare("UPDATE accounts SET registered = 1 WHERE username = ?")
    .bind(username)
    .run();
  return givePassword(username);
}

async function accountOf(username: string): Promise<StoredAccount> {
  const row = await env.DB.prepare(`SELECT ${ACCOUNT_COLUMNS} FROM accounts WHERE username = ?`)
    .bind(username)
    .first();
  return v.parse(ACCOUNT_ROW_SCHEMA, row);
}

describe("deleting an account", () => {
  it("leaves nothing of it but the count of its emails", async () => {
    const token = await registeredToken("Goner", { email: "goner@example.com" });
    const { id } = await accountOf("Goner");
    const password = await givePassword("Goner");
    await sendAs(token, "resend_confirmation");
    await logInAs("Goner", "wrong-password");

    expect((await sendAs(token, "delete_account", { password })).reply).toEqual(LOGGED_OUT);

    const { results: counted } = await env.DB.prepare(
      "SELECT id FROM sent_emails WHERE account_id = ?",
    )
      .bind(id)
      .all();
    const rows = JSON.stringify(await databaseRows());
    expect(counted).toHaveLength(1);
    expect(rows.split(id)).toHaveLength(counted.length + 1);
    expect(rows.toLowerCase()).not.toContain("goner");
    expect((await sendAs(token, "open_site")).reply).toEqual(rejectedReply("invalid_token"));
  });

  it("leaves the room it waits in, and the others stay in order", async () => {
    const [, second = "", third = ""] = await waitingRoom(3, ["Keeps1", "Goes2", "Keeps3"]);
    const password = await register("Goes2");

    await sendAs(second, "delete_account", { password });

    expect(roomOfReply((await sendAs(third, "open_site")).reply)).toMatchObject({
      state: "waiting",
      players: ["Keeps1", "Keeps3"],
      startQuestionEndsAt: null,
    });
  });

  it("lets a request that was under way neither join nor create a room", async () => {
    const [owner = ""] = await waitingRoom(2, ["RoomOwner"]);
    const { code } = roomOfReply((await sendAs(owner, "open_site")).reply);
    const token = await makeGuestToken("Vanishing");
    const account = await accountOf("Vanishing");
    const password = await register("Vanishing");
    await sendAs(token, "delete_account", { password });
    const before = await databaseRows();

    const joined = await joinRoom(env.DB, account, code);
    const created = await createRoom(env.DB, account, {
      type: "create_room",
      protocolVersion: PROTOCOL_VERSION,
      isPublic: false,
      size: 2,
    });

    expect(joined).toEqual(rejectedReply("invalid_token"));
    expect(created).toEqual(rejectedReply("invalid_token"));
    expect(await databaseRows()).toEqual(before);
  });

  it("counts a wrong password as a failed login of that account only", async () => {
    const token = await registeredToken("Counting", { email: "counting@example.com" });
    const password = await givePassword("Counting");
    const { id } = await accountOf("Counting");
    const accountsBefore = (await databaseRows())[0];

    const { reply } = await sendAs(token, "delete_account", { password: "wrong-password" });

    expect(reply).toEqual(rejectedReply("password_wrong"));
    expect((await databaseRows())[0]).toEqual(accountsBefore);
    const { results } = await env.DB.prepare("SELECT subject FROM failed_logins").all();
    expect(results.filter(({ subject }) => subject === `account:${id}`)).toHaveLength(1);
    expect((await sendAs(token, "delete_account", { password })).reply).toEqual(LOGGED_OUT);
  });

  it("needs the human check after 3 wrong passwords, also when many arrive at once", async () => {
    const token = await registeredToken("Guessed", { email: "guessed@example.com" });
    const password = await givePassword("Guessed");

    const guesses = await Promise.all(
      Array.from({ length: 6 }, async () =>
        sendAs(token, "delete_account", { password: "wrong-password", humanCheck: undefined }),
      ),
    );
    const before = await databaseRows();
    const unchecked = await sendAs(token, "delete_account", { password, humanCheck: undefined });
    const refused = await sendAs(token, "delete_account", { password, humanCheck: "refused" });

    const wrong = JSON.stringify(rejectedReply("password_wrong"));
    expect(guesses.filter(({ reply }) => JSON.stringify(reply) === wrong)).toHaveLength(3);
    expect(unchecked.reply).toEqual(rejectedReply("human_check_failed"));
    expect(refused.reply).toEqual(rejectedReply("human_check_failed"));
    expect(await databaseRows()).toEqual(before);
    expect((await sendAs(token, "delete_account", { password })).reply).toEqual(LOGGED_OUT);
  });

  it("is refused with its reason and changes nothing", async () => {
    const token = await registeredToken("Survivor", { email: "survivor@example.com" });
    const password = await givePassword("Survivor");
    const guest = await makeGuestToken("GuestStays");
    const before = await databaseRows();

    const replies = [
      await sendAs(token, "delete_account"),
      await sendAs(token, "delete_account", { password, humanCheck: 7 }),
      await sendAs(guest, "delete_account", { password }),
      await sendAs("f".repeat(64), "delete_account", { password }),
      await sendSiteIntent({ type: "delete_account", protocolVersion: PROTOCOL_VERSION, password }),
    ].map(({ reply }) => reply);

    expect(replies).toEqual(
      [
        "malformed_message",
        "malformed_message",
        "not_registered",
        "invalid_token",
        "not_logged_in",
      ].map(rejectedReply),
    );
    expect(await databaseRows()).toEqual(before);
  });
});

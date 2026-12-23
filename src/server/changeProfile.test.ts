import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import type { PlayerIcon } from "../shared/PlayerIcon";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { databaseRows } from "./testing/databaseRows";
import { iconOf } from "./testing/iconOf";
import { makeGuestToken } from "./testing/makeGuestToken";
import { rejectedReply } from "./testing/rejectedReply";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { sendSiteIntent } from "./testing/sendSiteIntent";
import { startedMatch } from "./testing/startedMatch";

const BEAR: PlayerIcon = { picture: "bear-head", color: "#000000", background: "#f0c020" };
const OWL: PlayerIcon = { picture: "owl", color: "#ffffff", background: "#102030" };
const FORGED_TOKEN = "f".repeat(64);

async function changesOf(kind: string): Promise<unknown> {
  return env.DB.prepare("SELECT COUNT(*) AS found FROM profile_changes WHERE kind = ?")
    .bind(kind)
    .first("found");
}

describe("changing the username", () => {
  it("shows the new name on the site and the name of joining in the room", async () => {
    const [, token] = await startedMatch("Joiner1", "Joiner2");

    const { reply } = await sendAs(token, "change_username", { username: "Renamed1" });

    expect(reply).toMatchObject({ type: "site_view", view: { username: "Renamed1" } });
    expect([...roomOfReply(reply).players].sort()).toEqual(["Joiner1", "Joiner2"]);
    const again = await makeGuestToken("Joiner1");
    expect((await sendAs(again, "open_site")).reply).toMatchObject({ view: { room: null } });
  });

  it("lets only 4 of many changes sent at the same time through", async () => {
    const token = await makeGuestToken("Hasty");
    const before = Number(await changesOf("username"));

    const answers = await Promise.all(
      [1, 2, 3, 4, 5, 6].map(async (number) =>
        sendAs(token, "change_username", { username: `Hasty${String(number)}` }),
      ),
    );

    const refused = answers.filter(({ status }) => status === 400);
    expect(refused.map(({ reply }) => reply)).toEqual([
      rejectedReply("username_change_too_soon"),
      rejectedReply("username_change_too_soon"),
    ]);
    expect(await changesOf("username")).toBe(before + 4);
  });

  it("gives a free name to one of two players who ask at the same time", async () => {
    const tokens = await Promise.all([makeGuestToken("Racer1"), makeGuestToken("Racer2")]);

    const answers = await Promise.all(
      tokens.map(async (token) => sendAs(token, "change_username", { username: "Prize" })),
    );

    const replies = answers.map(({ reply }) => reply);
    expect(replies).toContainEqual(rejectedReply("username_taken"));
    expect(replies).toContainEqual(expect.objectContaining({ type: "site_view" }));
  });
});

describe("changing the icon", () => {
  it("shows the new icon on the site and the icon of joining in the room", async () => {
    const token = await makeGuestToken("Painter");
    const joinedWith = await iconOf("Painter");
    await sendAs(token, "create_room", { isPublic: false, size: 2 });

    const { reply } = await sendAs(token, "change_icon", { icon: BEAR });

    expect(reply).toMatchObject({
      type: "site_view",
      view: { icon: BEAR, room: { players: [{ username: "Painter", icon: joinedWith }] } },
    });
    expect(await iconOf("Painter")).toEqual(BEAR);
  });

  it("to the icon the player already has changes nothing and is not counted", async () => {
    const token = await makeGuestToken("Content");
    await sendAs(token, "change_icon", { icon: BEAR });
    const before = await databaseRows();

    const { reply } = await sendAs(token, "change_icon", { icon: BEAR });

    expect(reply).toMatchObject({ type: "site_view", view: { icon: BEAR } });
    expect(await databaseRows()).toEqual(before);
  });

  it("is refused after 10 changes, also when username changes are left", async () => {
    const token = await makeGuestToken("Fickle");
    for (let change = 0; change < 10; change += 1) {
      await sendAs(token, "change_icon", { icon: change % 2 === 0 ? BEAR : OWL });
    }

    const { reply } = await sendAs(token, "change_icon", { icon: BEAR });
    const renamed = await sendAs(token, "change_username", { username: "Fickle2" });

    expect(reply).toEqual(rejectedReply("icon_change_too_soon"));
    expect(renamed.reply).toMatchObject({ type: "site_view", view: { icon: OWL } });
  });
});

describe("a profile change by a hostile client", () => {
  it.each([
    ["change_username", { username: "Stolen" }],
    ["change_icon", { icon: BEAR }],
  ])("is refused without a login or with a forged one: %s", async (type, fields) => {
    const intent = { type, protocolVersion: PROTOCOL_VERSION, ...fields };
    const before = await databaseRows();

    const missing = await sendSiteIntent(intent);
    const forged = await sendSiteIntent({ ...intent, token: FORGED_TOKEN });

    expect(missing.reply).toEqual(rejectedReply("not_logged_in"));
    expect(forged.reply).toEqual(rejectedReply("invalid_token"));
    expect(await databaseRows()).toEqual(before);
  });

  it("is refused as malformed when a field is missing or of another form", async () => {
    const token = await makeGuestToken("Mangler");
    const before = await databaseRows();

    const answers = [
      await sendAs(token, "change_username"),
      await sendAs(token, "change_username", { username: 7 }),
      await sendAs(token, "change_icon"),
      await sendAs(token, "change_icon", { icon: { ...BEAR, color: "red" } }),
      await sendAs(token, "change_icon", { icon: { ...BEAR, background: "#fff);x:url(a" } }),
    ];

    for (const { reply } of answers) {
      expect(reply).toEqual(rejectedReply("malformed_message"));
    }
    expect(await databaseRows()).toEqual(before);
  });
});

import { env } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { ROOM_CODE_ALPHABET } from "./ROOM_CODE_ALPHABET";
import { databaseRows } from "./testing/databaseRows";
import { makeGuestToken } from "./testing/makeGuestToken";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";

const ROOM_ROW = v.object({ id: v.string(), players: v.string() });
const PLACES = v.array(v.object({ account: v.string() }));
const PRIVATE_ROOM_OF_TWO = { isPublic: false, size: 2 } as const;

function rejected(reason: string): unknown {
  return { type: "rejected", protocolVersion: PROTOCOL_VERSION, actionId: null, reason };
}

async function roomCreatedBy(token: string, size = 2): Promise<string> {
  const { reply } = await sendAs(token, "create_room", { isPublic: false, size });
  return roomOfReply(reply).code;
}

async function fullRoom(first: string, second: string): Promise<readonly [string, string, string]> {
  const [firstToken, secondToken] = await Promise.all([
    makeGuestToken(first),
    makeGuestToken(second),
  ]);
  const code = await roomCreatedBy(firstToken);
  await sendAs(secondToken, "join_room", { code });
  return [code, firstToken, secondToken];
}

describe("creating a room", () => {
  it("puts its creator in a waiting private room with a new code", async () => {
    const token = await makeGuestToken("Creator");

    const { reply } = await sendAs(token, "create_room", PRIVATE_ROOM_OF_TWO);

    expect(reply).toMatchObject({
      type: "site_view",
      view: {
        username: "Creator",
        room: { size: 2, isPublic: false, state: "waiting", players: ["Creator"], accepted: [] },
      },
    });
    expect(roomOfReply(reply).code).toMatch(new RegExp(`^[${ROOM_CODE_ALPHABET}]{6}$`, "u"));
  });

  it("gives every room a different code", async () => {
    const tokens = await Promise.all(["Coder1", "Coder2", "Coder3"].map(makeGuestToken));

    const codes = await Promise.all(tokens.map(async (token) => roomCreatedBy(token)));

    expect(new Set(codes).size).toBe(3);
  });

  it("refuses a second room to a player already waiting in one", async () => {
    const token = await makeGuestToken("Busy");
    await roomCreatedBy(token);
    const before = await databaseRows();

    const { reply } = await sendAs(token, "create_room", PRIVATE_ROOM_OF_TWO);

    expect(reply).toEqual(rejected("already_busy"));
    expect(await databaseRows()).toEqual(before);
  });

  it("refuses a size other than 2, 3 or 4 as malformed", async () => {
    const token = await makeGuestToken("Sizer");

    const { reply } = await sendAs(token, "create_room", { isPublic: false, size: 5 });

    expect(reply).toEqual(rejected("malformed_message"));
  });
});

describe("joining a room", () => {
  it("adds a player who gives the code of a waiting room", async () => {
    const [host, guest] = await Promise.all([makeGuestToken("Host"), makeGuestToken("Guest")]);
    const code = await roomCreatedBy(host, 3);

    const { reply } = await sendAs(guest, "join_room", { code });

    expect(roomOfReply(reply)).toMatchObject({
      code,
      state: "waiting",
      players: ["Host", "Guest"],
      isAskingToStart: false,
    });
  });

  it("finds no room for a code no room has", async () => {
    const token = await makeGuestToken("Seeker");
    const before = await databaseRows();

    const { reply } = await sendAs(token, "join_room", { code: "ZZZZZZ" });

    expect(reply).toEqual(rejected("room_not_found"));
    expect(await databaseRows()).toEqual(before);
  });

  it("refuses a player when the room is full", async () => {
    const [code] = await fullRoom("Full1", "Full2");
    const late = await makeGuestToken("Late");
    const before = await databaseRows();

    const { reply } = await sendAs(late, "join_room", { code });

    expect(reply).toEqual(rejected("room_full"));
    expect(await databaseRows()).toEqual(before);
  });
});

describe("the question to accept the start", () => {
  it("is asked as soon as the room is full", async () => {
    const [, first] = await fullRoom("Ask1", "Ask2");

    const { reply } = await sendAs(first, "open_site");

    expect(roomOfReply(reply)).toMatchObject({ isAskingToStart: true, accepted: [] });
  });

  it("shows who has accepted and starts the match when all have", async () => {
    const [code, first, second] = await fullRoom("Yes1", "Yes2");

    const afterFirst = await sendAs(first, "answer_start", { answer: "yes" });
    const afterSecond = await sendAs(second, "answer_start", { answer: "yes" });

    expect(roomOfReply(afterFirst.reply)).toMatchObject({ state: "waiting", accepted: ["Yes1"] });
    const started = roomOfReply(afterSecond.reply);
    expect(started).toMatchObject({ code, state: "running", isAskingToStart: false });
    expect([...started.players].sort()).toEqual(["Yes1", "Yes2"]);
  });

  it("seats the players in the turn order the room drew", async () => {
    const [code, first, second] = await fullRoom("Order1", "Order2");
    await sendAs(first, "answer_start", { answer: "yes" });
    const { reply } = await sendAs(second, "answer_start", { answer: "yes" });

    const row = v.parse(
      ROOM_ROW,
      await env.DB.prepare("SELECT id, players FROM rooms WHERE code = ?").bind(code).first(),
    );
    const seats = await env.ROOMS.getByName(row.id).startMatch([]);

    const placesInRoom = v.parse(PLACES, JSON.parse(row.players));
    expect(placesInRoom.map(({ account }) => account)).toEqual(seats.map(({ account }) => account));
    expect(roomOfReply(reply).players).toHaveLength(2);
  });

  it.each([3, 4])("starts the match of a room for %i players when all accept", async (size) => {
    const names = Array.from(Array(size).keys(), (index) => `Size${String(size)}x${String(index)}`);
    const tokens = await Promise.all(names.map(async (name) => makeGuestToken(name)));
    const [creator, ...joiners] = tokens;
    const code = await roomCreatedBy(creator ?? "", size);
    for (const token of joiners) {
      await sendAs(token, "join_room", { code });
    }

    const replies = [];
    for (const token of tokens) {
      replies.push((await sendAs(token, "answer_start", { answer: "yes" })).reply);
    }

    const started = roomOfReply(replies.at(-1));
    expect(started).toMatchObject({ code, size, state: "running" });
    expect([...started.players].sort()).toEqual([...names].sort());
  });

  it("refuses an answer when no question is open", async () => {
    const token = await makeGuestToken("Early");
    await roomCreatedBy(token);
    const before = await databaseRows();

    const { reply } = await sendAs(token, "answer_start", { answer: "yes" });

    expect(reply).toEqual(rejected("no_question_open"));
    expect(await databaseRows()).toEqual(before);
  });

  it("refuses an answer from a player who is not in the room", async () => {
    await fullRoom("Member1", "Member2");
    const outsider = await makeGuestToken("Outsider");
    const before = await databaseRows();

    const { reply } = await sendAs(outsider, "answer_start", { answer: "yes" });

    expect(reply).toEqual(rejected("no_question_open"));
    expect(await databaseRows()).toEqual(before);
  });

  it("refuses a no until declining is built", async () => {
    const [, first] = await fullRoom("No1", "No2");
    const before = await databaseRows();

    const { reply } = await sendAs(first, "answer_start", { answer: "no" });

    expect(reply).toEqual(rejected("unknown_action"));
    expect(await databaseRows()).toEqual(before);
  });

  it("refuses a player who joins a room whose match is running", async () => {
    const [code, first, second] = await fullRoom("Run1", "Run2");
    await sendAs(first, "answer_start", { answer: "yes" });
    await sendAs(second, "answer_start", { answer: "yes" });
    const late = await makeGuestToken("Run3");

    const { reply } = await sendAs(late, "join_room", { code });

    expect(reply).toEqual(rejected("room_not_waiting"));
  });
});

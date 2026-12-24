import { runDurableObjectAlarm } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { databaseRows } from "./testing/databaseRows";
import { makeGuestToken } from "./testing/makeGuestToken";
import { rejectedReply } from "./testing/rejectedReply";
import { roomIdOf } from "./testing/roomIdOf";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { startedMatch } from "./testing/startedMatch";
import { waitingRoom } from "./testing/waitingRoom";

const QUESTION_MS = 20_000;
const REJOIN_WAIT_MS = 120_000;
const SHORTLY_MS = 5000;

type OpenRoom = {
  readonly code: string;
  readonly tokens: ReadonlyArray<string>;
};

async function viewOf(token: string): Promise<ReturnType<typeof roomOfReply>> {
  return roomOfReply((await sendAs(token, "open_site")).reply);
}

async function openRoom(size: number, names: ReadonlyArray<string>): Promise<OpenRoom> {
  const tokens = await waitingRoom(size, names);
  return { code: (await viewOf(tokens[0] ?? "")).code, tokens };
}

async function moveQuestionBack(code: string, byMs: number): Promise<void> {
  await env.DB.prepare("UPDATE rooms SET asked_at = asked_at - ?1 WHERE code = ?2")
    .bind(byMs, code)
    .run();
}

async function moveWaitsBack(code: string, byMs: number): Promise<void> {
  await env.DB.prepare(
    "UPDATE rejoin_waits SET removed_at = removed_at - ?1 WHERE room_id = (SELECT id FROM rooms WHERE code = ?2)",
  )
    .bind(byMs, code)
    .run();
}

type Answer = {
  readonly reply: unknown;
  readonly hasChanged: boolean;
};

async function answerTo(
  token: string,
  type: string,
  fields: Readonly<Record<string, unknown>>,
): Promise<Answer> {
  const before = JSON.stringify(await databaseRows());
  const { reply } = await sendAs(token, type, fields);
  return { reply, hasChanged: JSON.stringify(await databaseRows()) !== before };
}

function refused(reason: string): Answer {
  return { reply: rejectedReply(reason), hasChanged: false };
}

describe("leaving a waiting room", () => {
  it("passes the owner on to the player who joined next", async () => {
    const { code, tokens } = await openRoom(4, ["Pass1", "Pass2", "Pass3"]);
    const [owner = "", next = ""] = tokens;
    expect((await viewOf(next)).owner).toBe("Pass1");

    const { reply } = await sendAs(owner, "leave_room", { code });

    expect(reply).toMatchObject({ type: "site_view", view: { room: null } });
    expect(await viewOf(next)).toMatchObject({ owner: "Pass2", players: ["Pass2", "Pass3"] });
  });

  it("is refused to a player of another room or of none", async () => {
    const { code } = await openRoom(3, ["Inside1"]);
    const { tokens } = await openRoom(3, ["Elsewhere1"]);

    expect(await answerTo(tokens[0] ?? "", "leave_room", { code })).toEqual(refused("not_in_room"));
    expect(await answerTo(await makeGuestToken("Nowhere1"), "leave_room", { code })).toEqual(
      refused("not_in_room"),
    );
  });

  it("is refused once the match runs", async () => {
    const [code, token] = await startedMatch("Stuck1", "Stuck2");

    expect(await answerTo(token, "leave_room", { code })).toEqual(refused("room_not_waiting"));
  });

  it("is refused as malformed without a code", async () => {
    const { tokens } = await openRoom(3, ["Codeless1"]);

    expect(await answerTo(tokens[0] ?? "", "leave_room", {})).toEqual(refused("malformed_message"));
  });

  it("never leaves a match behind that some of its players are not in", async () => {
    for (const round of [1, 2, 3, 4, 5]) {
      const { code, tokens } = await openRoom(2, [
        `Cross1x${String(round)}`,
        `Cross2x${String(round)}`,
      ]);
      const [first = "", second = ""] = tokens;
      await sendAs(first, "answer_start", { answer: "yes" });

      const [left, accepted] = await Promise.all([
        sendAs(first, "leave_room", { code }),
        sendAs(second, "answer_start", { answer: "yes" }),
      ]);

      const room = await env.DB.prepare(
        "SELECT id, state, json_array_length(players) AS players FROM rooms WHERE code = ?",
      )
        .bind(code)
        .first();
      const hasMatch = (await env.ROOMS.getByName(String(room?.["id"])).replay()) !== null;
      const isLeft = left.status === 200;
      expect({ state: room?.["state"], players: room?.["players"], hasMatch }).toEqual(
        isLeft
          ? { state: "waiting", players: 1, hasMatch: false }
          : { state: "running", players: 2, hasMatch: true },
      );
      expect(accepted.status === 200).toBe(!isLeft);
    }
  });
});

describe("changing the size of a room", () => {
  it("is refused to a player who is not in the room", async () => {
    const { code } = await openRoom(3, ["Sized1"]);

    expect(
      await answerTo(await makeGuestToken("Unsized1"), "set_room_size", { code, size: 2 }),
    ).toEqual(refused("not_in_room"));
  });

  it("tells a player of a running match that it runs, whether they own the room or not", async () => {
    const { code, tokens } = await openRoom(2, ["Runs1", "Runs2"]);
    for (const token of tokens) {
      await sendAs(token, "answer_start", { answer: "yes" });
    }

    for (const token of tokens) {
      expect(await answerTo(token, "set_room_size", { code, size: 3 })).toEqual(
        refused("room_not_waiting"),
      );
    }
  });

  it("refuses a size other than 2, 3 or 4 as malformed", async () => {
    const { code, tokens } = await openRoom(3, ["Sized2"]);

    expect(await answerTo(tokens[0] ?? "", "set_room_size", { code, size: 5 })).toEqual(
      refused("malformed_message"),
    );
  });

  it("does not ask again when the owner sets the size the room has", async () => {
    const { code, tokens } = await openRoom(2, ["Same1", "Same2"]);
    const [owner = "", other = ""] = tokens;
    await sendAs(other, "answer_start", { answer: "yes" });
    const before = await databaseRows();

    const { reply } = await sendAs(owner, "set_room_size", { code, size: 2 });

    expect(roomOfReply(reply)).toMatchObject({ size: 2, accepted: ["Same2"] });
    expect(await databaseRows()).toEqual(before);
  });

  it("ends the question and forgets who accepted when the room grows", async () => {
    const { code, tokens } = await openRoom(2, ["Grow1", "Grow2"]);
    const [owner = "", other = ""] = tokens;
    await sendAs(other, "answer_start", { answer: "yes" });

    const { reply } = await sendAs(owner, "set_room_size", { code, size: 3 });

    expect(roomOfReply(reply)).toMatchObject({
      size: 3,
      accepted: [],
      startQuestionEndsAt: null,
    });
  });
});

describe("the 20 seconds of the question", () => {
  it("still takes an answer shortly before they end", async () => {
    const { code, tokens } = await openRoom(2, ["Soon1", "Soon2"]);
    await moveQuestionBack(code, QUESTION_MS - SHORTLY_MS);

    const { reply } = await sendAs(tokens[0] ?? "", "answer_start", { answer: "yes" });

    expect(roomOfReply(reply).accepted).toEqual(["Soon1"]);
  });

  it("takes neither a yes nor a no once they are over", async () => {
    const { code, tokens } = await openRoom(2, ["Over1", "Over2"]);
    await moveQuestionBack(code, QUESTION_MS);

    for (const answer of ["yes", "no"]) {
      expect(await answerTo(tokens[0] ?? "", "answer_start", { answer })).toEqual(
        refused("no_question_open"),
      );
    }
    expect((await viewOf(tokens[0] ?? "")).startQuestionEndsAt).toBeNull();
  });
});

describe("a start that nobody accepts", () => {
  it("closes the room and leaves no player pointing at it", async () => {
    const { code, tokens } = await openRoom(2, ["Silent1", "Silent2"]);
    const id = await roomIdOf(code);
    await moveQuestionBack(code, QUESTION_MS);

    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    const left = await env.DB.prepare(
      `SELECT (SELECT count(*) FROM rooms WHERE id = ?1) AS rooms,
(SELECT count(*) FROM accounts WHERE room_id = ?1) AS players`,
    )
      .bind(id)
      .first();
    expect(left).toEqual({ rooms: 0, players: 0 });
    const { reply } = await sendAs(tokens[0] ?? "", "create_room", { isPublic: false, size: 2 });
    expect(reply).toMatchObject({ type: "site_view" });
  });
});

describe("declining the start", () => {
  it("removes the player, ends the question and lets them back after 2 minutes", async () => {
    const { code, tokens } = await openRoom(3, ["Nay1", "Nay2", "Nay3"]);
    const [first = "", second = "", third = ""] = tokens;
    await sendAs(third, "answer_start", { answer: "yes" });

    const { reply } = await sendAs(first, "answer_start", { answer: "no" });

    expect(reply).toMatchObject({ type: "site_view", view: { room: null } });
    expect(await viewOf(second)).toMatchObject({
      owner: "Nay2",
      players: ["Nay2", "Nay3"],
      accepted: [],
      startQuestionEndsAt: null,
    });
    await moveWaitsBack(code, REJOIN_WAIT_MS - SHORTLY_MS);
    expect(await answerTo(first, "join_room", { code })).toEqual(refused("rejoin_wait"));
    await moveWaitsBack(code, SHORTLY_MS);
    expect(roomOfReply((await sendAs(first, "join_room", { code })).reply).players).toEqual([
      "Nay2",
      "Nay3",
      "Nay1",
    ]);
  });

  it("keeps the player out of that room only", async () => {
    const { tokens } = await openRoom(2, ["Only1", "Only2"]);
    const { code: otherCode } = await openRoom(3, ["Only3"]);
    const [, second = ""] = tokens;
    await sendAs(second, "answer_start", { answer: "no" });

    const { reply } = await sendAs(second, "join_room", { code: otherCode });

    expect(roomOfReply(reply).players).toEqual(["Only3", "Only2"]);
  });
});

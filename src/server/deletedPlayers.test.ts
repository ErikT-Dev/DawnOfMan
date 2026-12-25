import { env } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";
import { acceptAll } from "./testing/acceptAll";
import { closeWhileAway } from "./testing/closeWhileAway";
import { continueAll } from "./testing/continueAll";
import { deleteAccountOldWay } from "./testing/deleteAccountOldWay";
import { matchRecordsOf } from "./testing/matchRecordsOf";
import { rejectedReply } from "./testing/rejectedReply";
import { roomOfReply } from "./testing/roomOfReply";
import { runningMatchOf } from "./testing/runningMatchOf";
import type { SavedGame } from "./testing/SavedGame";
import { savedGameOf } from "./testing/savedGameOf";
import { savedRoomRow } from "./testing/savedRoomRow";
import { savedStateOf } from "./testing/savedStateOf";
import { sendAs } from "./testing/sendAs";
import { unfinishedPlayersOf } from "./testing/unfinishedPlayersOf";
import { watchConsole } from "./testing/watchConsole";

const NO_ROOM = { view: { room: null, savedGames: [] } };

async function historiesHolding(recordId: string | undefined): Promise<unknown> {
  return env.DB.prepare("SELECT count(*) AS kept FROM match_histories WHERE record_id = ?")
    .bind(recordId ?? "")
    .first("kept");
}

async function accountIdOf(username: string): Promise<unknown> {
  return env.DB.prepare("SELECT id FROM accounts WHERE username = ?").bind(username).first("id");
}

async function winnersOf(id: string): Promise<ReadonlyArray<unknown>> {
  const { game, players } = await savedStateOf(id);
  return players.filter(({ seat }) => game.winners?.includes(seat)).map(({ account }) => account);
}

async function sendAsPlayer(
  { code, tokens }: SavedGame,
  player: number,
  type: "continue_game" | "leave_match" | "leave_room",
): Promise<unknown> {
  return (await sendAs(tokens[player] ?? "", type, { code })).reply;
}

async function openSite({ tokens }: SavedGame): Promise<unknown> {
  return (await sendAs(tokens[0] ?? "", "open_site")).reply;
}

async function waitAloneInRoomOfSizeOne(id: string, username: string): Promise<void> {
  await env.DB.batch([
    env.DB.prepare(
      `UPDATE rooms SET state = 'waiting', size = 1, players = (
  SELECT json_group_array(json(place.value)) FROM json_each(rooms.match_players) AS place
  WHERE place.value ->> 'username' = ?2
) WHERE id = ?1`,
    ).bind(id, username),
    env.DB.prepare("UPDATE accounts SET room_id = ?1 WHERE username = ?2").bind(id, username),
  ]);
}

describe("a match with a player whose account was deleted before leaving was built", () => {
  it("is won by the last other player when it would close", async () => {
    const match = await runningMatchOf(["OldWay1", "OldWay2"]);
    await deleteAccountOldWay("OldWay2", match.id);

    await closeWhileAway(match.id);

    expect(await winnersOf(match.id)).toEqual([await accountIdOf("OldWay1")]);
    expect(await unfinishedPlayersOf(match.id)).toEqual([]);
    const [kept] = await matchRecordsOf(["OldWay1"]);
    expect(kept?.record).toMatchObject({ players: [{ result: "won" }, { result: "left" }] });
    expect(await historiesHolding(kept?.id)).toBe(1);
    expect(roomOfReply(await openSite(match))).toMatchObject({ state: "ended" });
    expect(await sendAsPlayer(match, 0, "leave_room")).toMatchObject(NO_ROOM);
  });

  it("is closed, continued by the others and won by the last of them", async () => {
    const match = await runningMatchOf(["OldWay3", "OldWay4", "OldWay5"]);
    await deleteAccountOldWay("OldWay5", match.id);
    await closeWhileAway(match.id);
    expect(await savedRoomRow(match.id)).toMatchObject({ state: "saved" });

    const playing = match.tokens.slice(0, 2);
    await continueAll({ ...match, tokens: playing });
    await acceptAll(playing);

    expect(await savedRoomRow(match.id)).toMatchObject({ state: "running", size: 2, players: 2 });
    await sendAsPlayer(match, 1, "leave_match");
    expect(await winnersOf(match.id)).toEqual([await accountIdOf("OldWay3")]);
    expect(roomOfReply(await openSite(match))).toMatchObject({ state: "ended" });
  });

  it("is won by the last player who has an account when another leaves", async () => {
    const match = await runningMatchOf(["OldWay6", "OldWay7", "OldWay8"]);
    await deleteAccountOldWay("OldWay8", match.id);

    await sendAsPlayer(match, 1, "leave_match");

    expect(await winnersOf(match.id)).toEqual([await accountIdOf("OldWay6")]);
    expect(await savedRoomRow(match.id)).toMatchObject({ state: "ended" });
  });

  it("is not won by the deleted player when the last other player leaves", async () => {
    const match = await runningMatchOf(["OldWay9", "OldWay10"]);
    await deleteAccountOldWay("OldWay10", match.id);

    await sendAsPlayer(match, 0, "leave_match");

    expect(await winnersOf(match.id)).toEqual([await accountIdOf("OldWay9")]);
  });

  it("is not left while the site cannot tell who was deleted", async () => {
    const match = await runningMatchOf(["OldWay11", "OldWay12"]);
    await deleteAccountOldWay("OldWay12", match.id);
    watchConsole();
    const prepare = env.DB.prepare.bind(env.DB);
    const failing = vi.spyOn(env.DB, "prepare").mockImplementation((query) => {
      if (query.includes("json_each(?2) AS player")) {
        throw new Error("away");
      }
      return prepare(query);
    });
    const refused = await sendAsPlayer(match, 0, "leave_match");
    failing.mockRestore();

    expect(refused).toEqual(rejectedReply("not_saved"));
    expect(await winnersOf(match.id)).toEqual([]);
    await sendAsPlayer(match, 0, "leave_match");
    expect(await winnersOf(match.id)).toEqual([await accountIdOf("OldWay11")]);
  });
});

describe("a saved game with only one player still in it", () => {
  it("cannot be continued, and ends for the player who tries", async () => {
    const game = await savedGameOf(["Single1", "Single2"]);
    await deleteAccountOldWay("Single2", game.id);

    expect(await sendAsPlayer(game, 0, "continue_game")).toEqual(rejectedReply("room_not_found"));

    expect(await openSite(game)).toMatchObject(NO_ROOM);
    expect(await savedRoomRow(game.id)).toBeNull();
    expect(await env.ROOMS.getByName(game.id).replay()).toContain("leave_match");
  });

  it("cannot be continued between a player leaving and the end of the match", async () => {
    const game = await savedGameOf(["Between1", "Between2"]);
    watchConsole();
    const batch = env.DB.batch.bind(env.DB);
    const failing = vi
      .spyOn(env.DB, "batch")
      .mockImplementationOnce(batch)
      .mockRejectedValue(new Error("away"));
    await sendAsPlayer(game, 1, "leave_match");
    failing.mockRestore();
    expect(await unfinishedPlayersOf(game.id)).toEqual(["Between1"]);

    expect(await sendAsPlayer(game, 0, "continue_game")).toEqual(rejectedReply("room_not_found"));

    expect(await openSite(game)).toMatchObject(NO_ROOM);
    expect(await savedRoomRow(game.id)).toBeNull();
  });

  it("does not lock out a player who already waits in its room of size 1", async () => {
    const game = await savedGameOf(["Locked1", "Locked2"]);
    await deleteAccountOldWay("Locked2", game.id);
    await waitAloneInRoomOfSizeOne(game.id, "Locked1");

    expect(roomOfReply(await openSite(game))).toMatchObject({ state: "waiting" });
    await env.ROOMS.getByName(game.id).refresh();

    expect(roomOfReply(await openSite(game))).toMatchObject({ state: "ended" });
    expect(await sendAsPlayer(game, 0, "leave_room")).toMatchObject(NO_ROOM);
  });

  it("can be left from its room of size 1", async () => {
    const game = await savedGameOf(["Locked3", "Locked4"]);
    await deleteAccountOldWay("Locked4", game.id);
    await waitAloneInRoomOfSizeOne(game.id, "Locked3");

    await sendAsPlayer(game, 0, "leave_match");

    expect(await unfinishedPlayersOf(game.id)).toEqual([]);
    expect(await sendAsPlayer(game, 0, "leave_room")).toMatchObject(NO_ROOM);
  });
});

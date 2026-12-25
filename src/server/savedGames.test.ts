import { runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { afterEach, describe, expect, it } from "vitest";
import { parseSiteListMessage } from "../shared/parseSiteListMessage";
import { parseSiteReply } from "../shared/parseSiteReply";
import type { SavedGameView } from "../shared/SavedGameView";
import { freeClosedRoom } from "./freeClosedRoom";
import { acceptAll } from "./testing/acceptAll";
import { closeWhileAway } from "./testing/closeWhileAway";
import { iconOf } from "./testing/iconOf";
import { makeGuestToken } from "./testing/makeGuestToken";
import { roomIdOf } from "./testing/roomIdOf";
import { savedGameOf } from "./testing/savedGameOf";
import { sendAs } from "./testing/sendAs";
import { startedMatch } from "./testing/startedMatch";
import { testRoomOf } from "./testing/testRoomOf";
import { watchConsole } from "./testing/watchConsole";

type Lists = ReadonlyArray<ReadonlyArray<SavedGameView>>;

type LobbyTab = { readonly lists: Lists; readonly close: () => Promise<void> };

const opened: LobbyTab[] = [];

async function openTab(token: string | null): Promise<LobbyTab> {
  const { webSocket: socket } = await exports.default.fetch(
    "https://dawn-of-man.test/api/players-online/connect",
    {
      headers: {
        Upgrade: "websocket",
        "Sec-WebSocket-Protocol": ["dawn-of-man", token ?? []].flat().join(", "),
      },
    },
  );
  const lists: Array<ReadonlyArray<SavedGameView>> = [];
  let isListening = false;
  const closed = new Promise<void>((resolve) => {
    socket?.addEventListener("close", () => {
      resolve();
    });
  });
  socket?.addEventListener("message", (event) => {
    const message = parseSiteListMessage(String(event.data));
    if (message.ok && message.value.type === "saved_games") {
      lists.push(message.value.games);
    }
    isListening ||= message.ok && message.value.type === "public_rooms";
  });
  socket?.accept();
  await expect.poll(() => isListening).toBe(true);
  const tab: LobbyTab = {
    lists,
    close: async () => {
      socket?.close(1000, "done");
      await closed;
    },
  };
  opened.push(tab);
  return tab;
}

function waitingOn(tab: LobbyTab): ReadonlyArray<ReadonlyArray<string>> | undefined {
  return tab.lists
    .at(-1)
    ?.map(({ players }) =>
      players.filter(({ isWaiting }) => isWaiting).map(({ username }) => username),
    );
}

async function savedGamesOnOpening(token: string): Promise<ReadonlyArray<SavedGameView>> {
  const reply = parseSiteReply(JSON.stringify((await sendAs(token, "open_site")).reply));
  if (!reply.ok || reply.value.type !== "site_view") {
    throw new Error("the site did not open");
  }
  return reply.value.view.savedGames;
}

async function accountOf(username: string): Promise<string> {
  return String(
    await env.DB.prepare("SELECT id FROM accounts WHERE username = ?").bind(username).first("id"),
  );
}

afterEach(async () => {
  await Promise.all(opened.splice(0).map(async (tab) => tab.close()));
});

describe("the saved games of a player", () => {
  it("hold the players, the round, the player's own points and when the match closed", async () => {
    const [code, second] = await startedMatch("Listed1", "Listed2");
    const id = await roomIdOf(code);
    await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
      storage.sql.exec(
        `UPDATE saved_match SET state = json_set(state, '$.game.round', 4,
'$.game.tribes[0].victoryPoints', 31, '$.game.tribes[1].victoryPoints', 31)`,
      );
    });
    expect(await savedGamesOnOpening(second)).toEqual([]);

    await closeWhileAway(id);

    const closedAt = await env.DB.prepare("SELECT closed_at FROM rooms WHERE id = ?")
      .bind(id)
      .first<number>("closed_at");
    const games = await savedGamesOnOpening(second);
    expect(games).toMatchObject([{ code, round: 4, victoryPoints: 31, closedAt }]);
    const marks = { hasLeft: false, isWaiting: false };
    expect(new Set(games[0]?.players)).toEqual(
      new Set([
        {
          account: await accountOf("Listed1"),
          username: "Listed1",
          icon: await iconOf("Listed1"),
          ...marks,
        },
        {
          account: await accountOf("Listed2"),
          username: "Listed2",
          icon: await iconOf("Listed2"),
          ...marks,
        },
      ]),
    );
    expect(Object.keys(games[0] ?? {}).sort()).toEqual([
      "closedAt",
      "code",
      "players",
      "round",
      "victoryPoints",
    ]);
    expect(JSON.stringify(games)).not.toContain(id);
  });

  it("show each player their own points only", async () => {
    const { id, tokens } = await savedGameOf(["Points1", "Points2"]);
    await env.DB.prepare(
      "UPDATE unfinished_matches SET victory_points = CASE account_id WHEN ?1 THEN 12 ELSE 34 END WHERE room_id = ?2",
    )
      .bind(await accountOf("Points1"), id)
      .run();

    const [first, second] = await Promise.all(tokens.map(savedGamesOnOpening));

    expect(first?.map(({ victoryPoints }) => victoryPoints)).toEqual([12]);
    expect(second?.map(({ victoryPoints }) => victoryPoints)).toEqual([34]);
  });

  it("mark a player who is no longer in the match, whose own list is without it", async () => {
    const { id, tokens } = await savedGameOf(["Stays1", "Gone1"]);
    await env.DB.prepare("DELETE FROM unfinished_matches WHERE room_id = ?1 AND account_id = ?2")
      .bind(id, await accountOf("Gone1"))
      .run();

    const [stays, gone] = await Promise.all(tokens.map(savedGamesOnOpening));

    const marks = stays?.[0]?.players.map(({ username, hasLeft }) => [username, hasLeft]) ?? [];
    expect(Object.fromEntries(marks)).toEqual({ Stays1: false, Gone1: true });
    expect(gone).toEqual([]);
  });

  it("show the bots of a test match as still in it", async () => {
    const { id, token } = await testRoomOf("WithBots1", 3);
    await closeWhileAway(id);

    const [game] = await savedGamesOnOpening(token);

    expect(game?.players.map(({ hasLeft }) => hasLeft)).toEqual([false, false, false]);
  });
});

describe("the saved games in an open lobby", () => {
  it("are sent when it opens, only to a player who is logged in", async () => {
    const { code, tokens } = await savedGameOf(["Opens1", "Opens2"]);
    const [player, outsider, visitor, forger] = await Promise.all([
      openTab(tokens[0] ?? ""),
      openTab(await makeGuestToken("Outsider1")),
      openTab(null),
      openTab("f".repeat(64)),
    ]);

    expect(player.lists.map((games) => games.map((game) => game.code))).toEqual([[code]]);
    expect(outsider.lists).toEqual([[]]);
    expect(visitor.lists).toEqual([]);
    expect(forger.lists).toEqual([]);
  });

  it("change when a match closes", async () => {
    const [code, token] = await startedMatch("Watches1", "Watches2");
    const tab = await openTab(token);
    expect(tab.lists).toEqual([[]]);

    await closeWhileAway(await roomIdOf(code));

    await expect.poll(() => tab.lists.length).toBe(2);
    expect(tab.lists.at(-1)?.map((game) => game.code)).toEqual([code]);
  });

  it("show who waits to continue, who went again, and lose the match when it goes on", async () => {
    const { code, tokens } = await savedGameOf(["Waits1", "Hears1"]);
    const [first = "", second = ""] = tokens;
    const tab = await openTab(second);
    const outsider = await openTab(await makeGuestToken("Outsider2"));
    expect(waitingOn(tab)).toEqual([[]]);

    await sendAs(first, "continue_game", { code });
    await expect.poll(() => waitingOn(tab)).toEqual([["Waits1"]]);
    await sendAs(first, "leave_room", { code });
    await expect.poll(() => waitingOn(tab)).toEqual([[]]);
    await sendAs(first, "continue_game", { code });
    await sendAs(second, "continue_game", { code });
    await expect.poll(() => new Set(waitingOn(tab)?.flat())).toEqual(new Set(["Hears1", "Waits1"]));
    await acceptAll(tokens);

    await expect.poll(() => tab.lists.at(-1)).toEqual([]);
    expect(await savedGamesOnOpening(second)).toEqual([]);
    expect(outsider.lists).toEqual([[]]);
  });

  it("show that a player who declined or whose connection was away is gone", async () => {
    const { id, code, tokens } = await savedGameOf(["Declines3", "Drops3"]);
    const [decliner = "", dropped = ""] = tokens;
    const tab = await openTab(decliner);
    await sendAs(decliner, "continue_game", { code });
    await sendAs(dropped, "continue_game", { code });

    await sendAs(decliner, "answer_start", { answer: "no" });
    await expect.poll(() => waitingOn(tab)).toEqual([["Drops3"]]);
    await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
      storage.sql.exec("UPDATE away_players SET away_at = away_at - 10000");
    });
    await env.ROOMS.getByName(id).refresh();

    await expect.poll(() => waitingOn(tab)).toEqual([[]]);
  });

  it("lose a saved game that is deleted", async () => {
    const { id, tokens } = await savedGameOf(["Deleted1", "Deleted2"]);
    const tab = await openTab(tokens[1] ?? "");
    expect(tab.lists.at(-1)).toHaveLength(1);

    await freeClosedRoom(env, id);

    await expect.poll(() => tab.lists.at(-1)).toEqual([]);
  });

  it("do not keep the other lists from an open tab when they cannot be read", async () => {
    const { id, tokens } = await savedGameOf(["Unread1", "Unread2"]);
    await env.DB.prepare("UPDATE rooms SET match_players = '{}' WHERE id = ?").bind(id).run();
    const errors = watchConsole();

    const tab = await openTab(tokens[0] ?? "");

    expect(tab.lists).toEqual([]);
    expect(errors()).toContainEqual([
      "A player's saved games could not be sent.",
      expect.anything(),
    ]);
  });
});

describe("the order of the saved games", () => {
  it("starts with the match that closed last", async () => {
    const { tokens } = await savedGameOf(["Order1", "Order2"]);
    const account = await accountOf("Order1");
    const [game] = await savedGamesOnOpening(tokens[0] ?? "");
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO rooms (id, code, size, public, state, players, accepted, created_at,
match_players, closed_at, round) SELECT 'later', 'LATER2', 2, 0, 'saved', '[]', '[]', 0,
match_players, closed_at + 1, 9 FROM rooms WHERE code = ?`,
      ).bind(game?.code ?? ""),
      env.DB.prepare(
        "INSERT INTO unfinished_matches (account_id, room_id, victory_points) VALUES (?, 'later', 5)",
      ).bind(account),
    ]);

    const codes = (await savedGamesOnOpening(tokens[0] ?? "")).map(({ code }) => code);

    expect(codes).toEqual(["LATER2", game?.code]);
  });
});

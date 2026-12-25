import * as v from "valibot";
import { describe, expect, it } from "vitest";
import type { OnlinePlayerView } from "../shared/OnlinePlayerView";
import type { PublicRoomView } from "../shared/PublicRoomView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SavedGameView } from "../shared/SavedGameView";
import { SESSION_TOKEN_ENTRY } from "../shared/SESSION_TOKEN_ENTRY";
import type { SessionToken } from "../shared/SessionToken";
import { accountIdFor } from "../shared/testing/accountIdFor";
import { createSiteListsFollower } from "./createSiteListsFollower";
import { FakeRoomConnections } from "./testing/FakeRoomConnections";

const URL = "wss://dawn.example/api/players-online/connect";
const TOKEN = v.parse(SESSION_TOKEN_ENTRY, "token-of-ann");
const ANN: OnlinePlayerView = {
  account: accountIdFor("Ann"),
  username: "Ann",
  icon: { picture: "owl", color: "#ffffff", background: "#102030" },
  status: "online",
};

type Following = {
  readonly site: FakeRoomConnections;
  readonly heard: ReadonlyArray<ReadonlyArray<OnlinePlayerView>>;
  readonly heardRooms: ReadonlyArray<ReadonlyArray<PublicRoomView>>;
  readonly heardGames: ReadonlyArray<ReadonlyArray<SavedGameView>>;
  readonly timesClosed: () => number;
  readonly stop: () => void;
};

function follow(token: SessionToken | null): Following {
  const site = new FakeRoomConnections();
  const heard: Array<ReadonlyArray<OnlinePlayerView>> = [];
  const heardRooms: Array<ReadonlyArray<PublicRoomView>> = [];
  const heardGames: Array<ReadonlyArray<SavedGameView>> = [];
  let timesClosed = 0;
  const { openSocket, scheduleRetry } = site;
  const stop = createSiteListsFollower({ url: URL, openSocket, scheduleRetry })(token, {
    onPlayers: (players) => {
      heard.push(players);
    },
    onPublicRooms: (rooms) => {
      heardRooms.push(rooms);
    },
    onSavedGames: (games) => {
      heardGames.push(games);
    },
    onMaintenance: () => {
      timesClosed += 1;
    },
  });
  return { site, heard, heardRooms, heardGames, timesClosed: () => timesClosed, stop };
}

function listOf(players: ReadonlyArray<OnlinePlayerView>, version = PROTOCOL_VERSION): string {
  return JSON.stringify({ type: "players_online", protocolVersion: version, players });
}

describe("createSiteListsFollower", () => {
  it("sends the token as the second protocol, never in the address, and none for a visitor", () => {
    expect(follow(TOKEN).site.latest()).toMatchObject({
      url: URL,
      protocols: ["dawn-of-man", TOKEN],
    });
    expect(follow(null).site.latest()).toMatchObject({ url: URL, protocols: ["dawn-of-man"] });
  });

  it("passes on every list, sends nothing and ignores what it cannot read", () => {
    const { site, heard } = follow(null);
    site.open();
    site.deliverText(listOf([ANN]));
    site.deliverText("not json");
    site.deliverText(listOf([]));
    expect(heard).toEqual([[ANN], []]);
    expect(site.sentMessages()).toEqual([]);
  });

  it("passes on the public rooms apart from the players", () => {
    const { site, heard, heardRooms } = follow(null);
    const { account, username, icon } = ANN;
    const rooms: ReadonlyArray<PublicRoomView> = [
      { code: "ABCDEF", size: 3, players: [{ account, username, icon }] },
    ];
    site.open();
    site.deliverText(
      JSON.stringify({ type: "public_rooms", protocolVersion: PROTOCOL_VERSION, rooms }),
    );
    expect(heardRooms).toEqual([rooms]);
    expect(heard).toEqual([]);
  });

  it("passes on the player's saved games and ignores one it cannot read", () => {
    const { site, heard, heardGames } = follow(TOKEN);
    const { account, username, icon } = ANN;
    const game: SavedGameView = {
      code: "ABCDEF",
      round: 7,
      victoryPoints: 12,
      closedAt: 1_000,
      players: [{ account, username, icon, hasLeft: false, isWaiting: true }],
    };
    const listed = { type: "saved_games", protocolVersion: PROTOCOL_VERSION };
    site.open();
    site.deliverText(JSON.stringify({ ...listed, games: [game] }));
    site.deliverText(JSON.stringify({ ...listed, games: [{ ...game, round: null }] }));
    expect(heardGames).toEqual([[game]]);
    expect(heard).toEqual([]);
  });

  it("connects again after a lost connection until it is stopped", () => {
    const { site, heard, stop } = follow(TOKEN);
    site.open();
    site.dropConnection();
    expect(site.retries[0]?.delayMs).toBe(1_000);
    site.runRetries();
    site.deliverText(listOf([ANN]));
    expect(heard).toEqual([[ANN]]);
    site.dropConnection();
    stop();
    site.runRetries();
    expect(site.opened).toHaveLength(2);
  });

  it("says that the site is under maintenance and does not connect again", () => {
    const { site, timesClosed } = follow(TOKEN);
    site.open();
    site.dropConnection(4009);
    expect(timesClosed()).toBe(1);
    expect(site.retries).toEqual([]);
  });

  it("stops for good when the page is outdated", () => {
    const { site, heard } = follow(TOKEN);
    site.open();
    site.deliverText(listOf([ANN], PROTOCOL_VERSION + 1));
    expect(site.latest().isClosedByClient).toBe(true);
    site.dropConnection();
    expect(site.retries).toEqual([]);
    expect(heard).toEqual([]);
  });
});

import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import type { HistoryPlace } from "../shared/HistoryPlace";
import type { MatchHistoryView } from "../shared/MatchHistoryView";
import type { MatchRecordView } from "../shared/MatchRecordView";
import { parseSiteReply } from "../shared/parseSiteReply";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { accountIdOf } from "./testing/accountIdOf";
import { databaseRows } from "./testing/databaseRows";
import { databaseRowsUsedBy } from "./testing/databaseRowsUsedBy";
import { endMatchOnWaking } from "./testing/endMatchOnWaking";
import { iconOf } from "./testing/iconOf";
import { makeGuestToken } from "./testing/makeGuestToken";
import { matchEndedOnWaking } from "./testing/matchEndedOnWaking";
import { rejectedReply } from "./testing/rejectedReply";
import { runningMatchOf } from "./testing/runningMatchOf";
import { sendAs } from "./testing/sendAs";
import { sendSiteIntent } from "./testing/sendSiteIntent";
import { testRoomOf } from "./testing/testRoomOf";

const MATCHES = 45;
const ROWS_READ_PER_PAGE = 100;

const INSERT_MATCHES = `INSERT INTO match_records (id, ended_at, record)
SELECT ?1 || printf('%02d', value), value / 2, json_object('startedAt', 0, 'endedAt', value / 2,
'playedMs', 1, 'rounds', value, 'players', json_array(json(?2)))
FROM json_each(?3)`;

const INSERT_HISTORY = `INSERT INTO match_histories (account_id, ended_at, record_id)
SELECT ?1, ended_at, id FROM match_records WHERE id LIKE ?2 || '%'`;

async function ask(fields: Readonly<Record<string, unknown>>): Promise<SiteReply> {
  const { reply } = await sendSiteIntent({ protocolVersion: PROTOCOL_VERSION, ...fields });
  const parsed = parseSiteReply(JSON.stringify(reply));
  if (!parsed.ok) {
    throw new Error(`the reply is unreadable: ${parsed.error}`);
  }
  return parsed.value;
}

async function historyOf(
  player: string,
  after: HistoryPlace | null = null,
): Promise<MatchHistoryView> {
  const reply = await ask({ type: "open_history", player, after });
  if (reply.type !== "match_history") {
    throw new Error(`the history was answered with ${reply.type}`);
  }
  return reply.history;
}

async function recordOf(recordId: string | undefined): Promise<MatchRecordView> {
  const reply = await ask({ type: "open_record", recordId });
  if (reply.type !== "match_record") {
    throw new Error(`the record was answered with ${reply.type}`);
  }
  return reply.record;
}

async function giveManyMatches(username: string): Promise<string> {
  await makeGuestToken(username);
  const account = await accountIdOf(username);
  const player = {
    account,
    seat: 1,
    result: "won",
    leftInRound: null,
    place: 1,
    victoryPoints: 3,
    endPoints: {
      leader: 1,
      settlements: 2,
      villages: 0,
      cities: 0,
      domestications: 0,
      upgrades: 0,
      influence: 0,
      strength: 0,
    },
    age: 1,
    settlements: { settlement: 2, village: 0, city: 0 },
    completeCards: 0,
  };
  const numbers = Array.from({ length: MATCHES }, (unused, index) => index);
  await env.DB.batch([
    env.DB.prepare(INSERT_MATCHES).bind(username, JSON.stringify(player), JSON.stringify(numbers)),
    env.DB.prepare(INSERT_HISTORY).bind(account, username),
  ]);
  return account;
}

describe("a match history", () => {
  it("shows anyone the match and its record, with the names and icons of now", async () => {
    const { tokens, names } = await matchEndedOnWaking("Shown1", "Shown2");
    const accounts = [await accountIdOf(names[0]), await accountIdOf(names[1])] as const;
    await sendAs(tokens[1], "change_username", { username: "Renamed2" });
    const loser = { account: accounts[0], username: names[0], icon: await iconOf(names[0]) };
    const winner = { account: accounts[1], username: "Renamed2", icon: await iconOf("Renamed2") };

    const history = await historyOf(accounts[0]);

    expect(history).toMatchObject({ player: loser, moreAfter: null });
    expect(history.entries).toHaveLength(1);
    const [entry] = history.entries;
    expect(entry).toMatchObject({
      result: "lost",
      winners: [{ player: winner }],
      playerCount: 2,
    });
    const record = await recordOf(entry?.recordId);
    expect(new Set(record.players.map(({ player }) => player))).toEqual(new Set([loser, winner]));
    const own = record.players.find(({ player }) => player?.account === accounts[0]);
    expect(own).toMatchObject({ result: "lost", place: entry?.place });
    expect(own?.totalPoints).toBe(entry?.totalPoints);
    expect(record).toMatchObject({ endedAt: entry?.endedAt, rounds: entry?.rounds });
  });

  it("shows no name, icon or id of a deleted account, whose own history is gone", async () => {
    const { names } = await matchEndedOnWaking("Kept1", "Gone2");
    const [kept, gone] = [await accountIdOf(names[0]), await accountIdOf(names[1])];
    await env.DB.prepare("DELETE FROM accounts WHERE id = ?").bind(gone).run();

    const { entries } = await historyOf(kept);
    expect(entries).toMatchObject([{ winners: [{ player: null }] }]);
    const record = await recordOf(entries[0]?.recordId);

    expect(record.players.filter(({ player }) => player === null)).toHaveLength(1);
    expect(JSON.stringify([entries, record])).not.toContain(gone);
    expect(await ask({ type: "open_history", player: gone, after: null })).toEqual(
      rejectedReply("player_not_found"),
    );
  });

  it("comes in pages, newest first, each reading only its own matches", async () => {
    const account = await giveManyMatches("Veteran");
    const pages: MatchHistoryView[] = [];
    const { read } = await databaseRowsUsedBy(async () => {
      pages.push(await historyOf(account));
    });
    pages.push(await historyOf(account, pages[0]?.moreAfter));
    pages.push(await historyOf(account, pages[1]?.moreAfter));

    expect(read).toBeLessThanOrEqual(ROWS_READ_PER_PAGE);
    expect(pages.map(({ entries }) => entries.length)).toEqual([20, 20, 5]);
    expect(pages.at(-1)?.moreAfter).toBeNull();
    const rounds = pages.flatMap(({ entries }) => entries.map((entry) => entry.rounds));
    expect(rounds).toEqual(Array.from({ length: MATCHES }, (unused, index) => MATCHES - 1 - index));
    expect(pages[0]?.entries[0]?.totalPoints).toBe(6);
  });

  it("refuses unknown and malformed requests and changes nothing", async () => {
    const token = await makeGuestToken("Prying");
    const player = await accountIdOf("Prying");
    const before = await databaseRows();

    const replies = [
      await sendAs(token, "open_history", { player: "Prying", after: null }),
      await sendAs(token, "open_record", { recordId: "unknown" }),
      await sendAs(token, "open_history", { player }),
      await sendAs(token, "open_history", { player, after: { endedAt: 1.5, recordId: "" } }),
      await sendAs(token, "open_history", { player, after: { endedAt: "0", recordId: "" } }),
      await sendAs(token, "open_history", { player: { id: player }, after: null }),
      await sendAs(token, "open_record", { recordId: ["unknown"] }),
    ];

    expect(replies.map(({ reply }) => reply)).toEqual([
      rejectedReply("player_not_found"),
      rejectedReply("record_not_found"),
      ...Array.from({ length: 5 }, () => rejectedReply("malformed_message")),
    ]);
    expect(await databaseRows()).toEqual(before);
  });
});

describe("the record of a room's match", () => {
  it("is named in the room's view once the match has ended, beside the ids of its players", async () => {
    const { id, tokens, names } = await matchEndedOnWaking("Named1", "Named2");
    const account = await accountIdOf(names[0]);
    const { entries } = await historyOf(account);
    const { reply } = await sendAs(tokens[0], "open_site");
    expect(reply).toMatchObject({
      view: { account, room: { recordId: entries[0]?.recordId } },
    });
    const placesOfPlayer = JSON.stringify(reply).split(`"account":"${account}"`).length - 1;
    expect(placesOfPlayer).toBe(3);
    expect(JSON.stringify(reply)).not.toContain(id);
  });

  it("is not named while a match runs, nor after a test match, whose bot has no id", async () => {
    const { tokens } = await runningMatchOf(["Unnamed1", "Unnamed2"]);
    const { id, token } = await testRoomOf("Unnamed3", 2);
    await endMatchOnWaking(id);

    expect((await sendAs(tokens[0] ?? "", "open_site")).reply).toMatchObject({
      view: { room: { state: "running", recordId: null } },
    });
    const { reply } = await sendAs(token, "open_site");
    expect(reply).toMatchObject({ view: { room: { state: "ended", recordId: null } } });
    expect(JSON.stringify(reply)).toContain('"account":null');
    expect(JSON.stringify(reply)).not.toContain('"account":"bot-');
  });
});

import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { HistoryEntryView } from "../shared/HistoryEntryView";
import type { HistoryPlace } from "../shared/HistoryPlace";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteIntent } from "../shared/SiteIntent";
import { accountIdFor } from "../shared/testing/accountIdFor";
import { MAINTENANCE_TEXTS } from "./MAINTENANCE_TEXTS";
import { REASON_TEXTS } from "./REASON_TEXTS";
import type { SiteAnswer } from "./SiteAnswer";
import { FakeSite } from "./testing/FakeSite";
import { openSiteAt } from "./testing/openSiteAt";
import { pressButton } from "./testing/pressButton";
import { historyPlayer, sampleRecord } from "./testing/sampleRecord";
import { siteOfAnn } from "./testing/siteOfAnn";
import { siteViewOf } from "./testing/siteViewOf";
import { UNREACHABLE_TEXT } from "./UNREACHABLE_TEXT";

const protocolVersion = PROTOCOL_VERSION;
const BOBS_HISTORY = `#/player/${accountIdFor("Bob")}`;
const LAST_OF_PAGE: HistoryPlace = { endedAt: 5, recordId: "newest" };

function entryOf(recordId: string, change: Partial<HistoryEntryView> = {}): HistoryEntryView {
  return {
    recordId,
    endedAt: new Date(2026, 11, 24, 22, 45).getTime(),
    result: "lost",
    place: 2,
    totalPoints: 1,
    winners: [
      { player: historyPlayer("Ann"), totalPoints: 47 },
      { player: null, totalPoints: 47 },
    ],
    playerCount: 3,
    rounds: 24,
    ...change,
  };
}

function historyOf(
  entries: ReadonlyArray<HistoryEntryView>,
  moreAfter: HistoryPlace | null = null,
): SiteAnswer {
  const history = { player: historyPlayer("Bob"), entries, moreAfter };
  return { ok: true, value: { type: "match_history", protocolVersion, history } };
}

function answerFromPages(intent: SiteIntent): SiteAnswer {
  if (intent.type === "open_record") {
    const record = sampleRecord(intent.recordId);
    return { ok: true, value: { type: "match_record", protocolVersion, record } };
  }
  return intent.type === "open_history" && intent.after === null
    ? historyOf([entryOf("newest")], LAST_OF_PAGE)
    : historyOf([entryOf("oldest", { result: "won", place: 1 })]);
}

function siteAnswering(answer: (intent: SiteIntent) => SiteAnswer): FakeSite {
  return siteOfAnn(siteViewOf("Ann", null), answer);
}

async function matchesOfBob(): Promise<HTMLElement> {
  return screen.findByRole("list", { name: "Matches of Bob" });
}

async function entryCount(): Promise<number> {
  return within(await matchesOfBob()).getAllByRole("link", { name: /^Full record/u }).length;
}

function rowTexts(name: string): ReadonlyArray<string | null> {
  return screen
    .getAllByRole("row")
    .filter((row) => within(row).queryByRole("rowheader", { name }) !== null)
    .flatMap((row) => within(row).getAllByRole("cell"))
    .map((cell) => cell.textContent);
}

describe("match histories and records", () => {
  afterEach(() => {
    window.location.hash = "";
  });

  it("open from a player's name in the lobby, and close back to it", async () => {
    const site = siteAnswering(answerFromPages);
    openSiteAt("", site);
    await screen.findByRole("heading", { name: "Lobby" });
    site.sendPlayersOnline([{ ...historyPlayer("Bob"), status: "online" }]);
    fireEvent.click(await screen.findByRole("link", { name: "Bob" }));
    expect(await entryCount()).toBe(1);
    expect(site.intents.at(-1)).toEqual({
      type: "open_history",
      protocolVersion,
      player: accountIdFor("Bob"),
      after: null,
    });
    pressButton("Back to the lobby");
    expect(await screen.findByRole("heading", { name: "Lobby" })).toBeDefined();
  });

  it("show each match with its date, result, points, winners, players and rounds", async () => {
    openSiteAt(BOBS_HISTORY, siteAnswering(answerFromPages));
    expect((await matchesOfBob()).textContent).toBe(
      "24 Dec 2026, 22:453 players · 24 roundsLost, 2nd of 31 victory pointWinnersAnn47 pointsDeleted player47 pointsFull record",
    );
    expect(screen.queryByRole("link", { name: "Deleted player" })).toBeNull();
  });

  it("show older matches on request, until there are no more", async () => {
    const site = siteAnswering(answerFromPages);
    openSiteAt(BOBS_HISTORY, site);
    fireEvent.click(await screen.findByRole("button", { name: "Show more matches" }));
    await waitFor(async () => {
      expect(await entryCount()).toBe(2);
    });
    expect(site.intents.at(-1)).toMatchObject({ type: "open_history", after: LAST_OF_PAGE });
    expect(screen.queryByRole("button", { name: "Show more matches" })).toBeNull();
  });

  it("open a full match record from an entry, and go back without reading again", async () => {
    const site = siteAnswering(answerFromPages);
    openSiteAt(BOBS_HISTORY, site);
    fireEvent.click(await screen.findByRole("link", { name: /^Full record/u }));
    expect(await screen.findByRole("table", { name: "Players" })).toBeDefined();
    expect(screen.getByText("20 Dec 2026, 19:05")).toBeDefined();
    expect(screen.getByText("3 h 13 min")).toBeDefined();
    expect(rowTexts("Result")).toEqual(["Won", "Left in round 9"]);
    expect(rowTexts("Place")).toEqual(["1st", "2nd"]);
    expect(rowTexts("Victory points")).toEqual(["47", "47"]);
    expect(rowTexts("Scored during the match")).toEqual(["30", "30"]);
    expect(rowTexts("For settlements of any level")).toEqual(["5", "5"]);
    expect(rowTexts("Complete discovery cards")).toEqual(["8", "8"]);
    const readBefore = site.intents.length;
    fireEvent.click(screen.getByRole("link", { name: "Back to the match history of Bob" }));
    expect(await entryCount()).toBe(1);
    expect(site.intents).toHaveLength(readBefore);
  });

  it("say that a player or a record is not there", async () => {
    openSiteAt(
      "#/record/gone",
      siteAnswering(({ type }) =>
        FakeSite.rejected(type === "open_record" ? "record_not_found" : "player_not_found"),
      ),
    );
    expect((await screen.findByRole("alert")).textContent).toBe(REASON_TEXTS.record_not_found);
    expect(screen.queryByRole("button", { name: "Try again" })).toBeNull();
    window.location.hash = BOBS_HISTORY;
    expect(await screen.findByText(REASON_TEXTS.player_not_found)).toBeDefined();
  });

  it("can be tried again when the site could not be reached", async () => {
    const site = siteAnswering(() => ({ ok: false, error: "unreachable" }));
    openSiteAt(BOBS_HISTORY, site);
    const again = await screen.findByRole("button", { name: "Try again" });
    expect(screen.getByRole("alert").textContent).toBe(UNREACHABLE_TEXT);
    site.answerWith(answerFromPages);
    fireEvent.click(again);
    expect(await entryCount()).toBe(1);
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("give way to the maintenance message while the site is closed", async () => {
    openSiteAt(
      BOBS_HISTORY,
      siteAnswering(() => FakeSite.rejected("maintenance")),
    );
    expect(await screen.findByRole("heading", { name: MAINTENANCE_TEXTS.heading })).toBeDefined();
    expect(screen.getAllByRole("button", { name: "Try again" })).toHaveLength(1);
  });

  it("open for a visitor who has no account, who still gets a username suggested", async () => {
    const site = new FakeSite(null, (intent) =>
      intent.type === "open_site"
        ? FakeSite.visitor("Swift River Hunter")
        : answerFromPages(intent),
    );
    openSiteAt(BOBS_HISTORY, site);
    expect(await entryCount()).toBe(1);
    pressButton("Back to the lobby");
    expect(await screen.findByDisplayValue("Swift River Hunter")).toBeDefined();
  });
});

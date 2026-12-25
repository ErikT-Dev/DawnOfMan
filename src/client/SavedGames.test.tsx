import { act, fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { SavedGameView } from "../shared/SavedGameView";
import type { SiteIntent } from "../shared/SiteIntent";
import { accountIdFor } from "../shared/testing/accountIdFor";
import type { SiteAnswer } from "./SiteAnswer";
import { FakeSite } from "./testing/FakeSite";
import { listedPlayers } from "./testing/listedPlayers";
import { openSiteAt } from "./testing/openSiteAt";
import { pressButton } from "./testing/pressButton";
import { savedGameOf } from "./testing/savedGameOf";
import { siteOfAnn } from "./testing/siteOfAnn";
import { siteViewOf } from "./testing/siteViewOf";

type RoomOfNames = NonNullable<Parameters<typeof siteViewOf>[1]>;

const ICON = siteViewOf("Ann", null).icon;
const CONTINUING: RoomOfNames = {
  size: 3,
  matchPlayers: ["Ann", "Bob", "Cid", "Dan"].map((username) => ({
    account: accountIdFor(username),
    username,
    icon: ICON,
  })),
};

async function openLobby(
  savedGames: ReadonlyArray<SavedGameView>,
  answer: (intent: SiteIntent) => SiteAnswer = () => FakeSite.view(siteViewOf("Ann", null)),
): Promise<FakeSite> {
  const site = siteOfAnn({ ...siteViewOf("Ann", null), savedGames }, answer);
  openSiteAt("", site);
  await screen.findByRole("heading", { name: "Lobby" });
  return site;
}

async function openContinuing(
  room: RoomOfNames,
  waiting: ReadonlyArray<string>,
  answer: (intent: SiteIntent) => SiteAnswer = () => FakeSite.rejected("unknown_action"),
): Promise<void> {
  const savedGames = [
    savedGameOf({ players: ["Ann", "Bob", "Cid", "Dan"], left: ["Dan"], waiting }),
  ];
  const view = { ...siteViewOf("Ann", { ...CONTINUING, ...room }), savedGames };
  openSiteAt("", siteOfAnn(view, answer));
  await screen.findByRole("heading", { name: "Waiting room" });
}

async function pressAndWait(name: string): Promise<void> {
  pressButton(name);
  await act(async () => Promise.resolve());
}

function savedGames(): HTMLElement {
  return screen.getByRole("region", { name: "Saved games" });
}

function playersOfMatch(): ReadonlyArray<string | null> {
  const players = within(savedGames()).getByRole("list", { name: "Players of match ABCDEF" });
  return within(players)
    .getAllByRole("listitem")
    .map((item) => item.textContent);
}

describe("the saved games in the lobby", () => {
  it("shows the players, who left, the round, the own points and when it was closed", async () => {
    await openLobby([savedGameOf({ players: ["Ann", "Bob", "Cid"], left: ["Cid"] })]);
    expect(playersOfMatch()).toEqual(["Ann", "Bob", "Cid (left)"]);
    expect(within(savedGames()).getByText("Round 7")).toBeDefined();
    expect(within(savedGames()).getByText("Your victory points: 12")).toBeDefined();
    expect(within(savedGames()).getByText("Closed 22 Dec, 21:40")).toBeDefined();
  });

  it("is not there for a player without saved games", async () => {
    await openLobby([]);
    expect(screen.queryByRole("region", { name: "Saved games" })).toBeNull();
  });

  it("says who is waiting in its room as soon as the site tells", async () => {
    const players = ["Ann", "Bob", "Cid"];
    const site = await openLobby([savedGameOf({ players })]);
    expect(screen.queryByText("Waiting for you")).toBeNull();
    act(() => {
      site.sendSavedGames([savedGameOf({ players, waiting: ["Bob"] })]);
    });
    expect(screen.getByText("Waiting for you")).toBeDefined();
    expect(playersOfMatch()).toEqual(["Ann", "Bob (waiting)", "Cid"]);
    act(() => {
      site.sendSavedGames([savedGameOf({ players, waiting: ["Bob", "Cid"] })]);
    });
    expect(playersOfMatch()).toEqual(["Ann", "Bob (waiting)", "Cid (waiting)"]);
  });

  it("opens the waiting room of the saved game on Continue", async () => {
    const site = await openLobby([savedGameOf()], () =>
      FakeSite.view(siteViewOf("Ann", CONTINUING)),
    );
    await pressAndWait("Continue match ABCDEF");
    expect(site.intents.at(-1)).toMatchObject({ type: "continue_game", code: "ABCDEF" });
    expect(screen.getByRole("heading", { name: "Waiting room" })).toBeDefined();
  });

  it("asks before a player leaves a match for good", async () => {
    const site = await openLobby([savedGameOf(), savedGameOf({ code: "GHJKMN" })], () =>
      FakeSite.view({ ...siteViewOf("Ann", null), savedGames: [savedGameOf()] }),
    );
    pressButton("Leave match GHJKMN");
    expect(screen.getByRole("dialog", { name: "Leave this match?" })).toBeDefined();
    expect(site.intentTypes()).toEqual(["open_site"]);
    await pressAndWait("Leave for good");
    expect(site.intents.at(-1)).toMatchObject({ type: "leave_match", code: "GHJKMN" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.queryByRole("button", { name: "Continue match GHJKMN" })).toBeNull();
    expect(screen.getByRole("button", { name: "Continue match ABCDEF" })).toBeDefined();
  });

  it("leaves nothing when the question is closed with Escape", async () => {
    const site = await openLobby([savedGameOf()]);
    const leave = screen.getByRole("button", { name: "Leave match ABCDEF" });
    leave.focus();
    fireEvent.click(leave);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(leave.matches(":focus")).toBe(true);
    expect(site.intentTypes()).toEqual(["open_site"]);
  });

  it("offers to leave one when the player has too many unfinished matches", async () => {
    await openLobby([savedGameOf()], () => FakeSite.rejected("too_many_unfinished_matches"));
    const offer = "Leave one of these matches to create or join another room.";
    expect(screen.queryByText(offer)).toBeNull();
    await pressAndWait("Create room");
    expect(within(savedGames()).getByText(offer)).toBeDefined();
    expect(screen.getByRole("alert").textContent).toMatch(/^You already have 3 unfinished/u);
  });
});

describe("the waiting room of a saved game", () => {
  it("shows who is still missing, without those who left", async () => {
    await openContinuing({ players: ["Ann", "Bob"] }, ["Ann", "Bob"]);
    expect(listedPlayers().slice(-1)).toEqual(["CidNot here yet"]);
    expect(screen.queryByText(/Dan/u)).toBeNull();
    expect(screen.getByText("Waiting for 1 more player.")).toBeDefined();
    expect(screen.getByText(/^The room of a saved game\./u)).toBeDefined();
  });

  it("asks everyone to go on with the match, not to start it", async () => {
    const full: RoomOfNames = { players: ["Ann", "Bob", "Cid"], startQuestionEndsAt: 20_000 };
    await openContinuing(full, ["Ann", "Bob", "Cid"]);
    expect(screen.getByText("Everyone is here. Accept to go on with the match.")).toBeDefined();
  });

  it("says that everyone accepted going on", async () => {
    const players = ["Ann", "Bob", "Cid"];
    await openContinuing({ players, accepted: players, startQuestionEndsAt: 20_000 }, players);
    expect(screen.getByText("Everyone has accepted. The match goes on.")).toBeDefined();
  });

  it("tells a player who declined that the way back is their saved games", async () => {
    const players = ["Ann", "Bob", "Cid"];
    await openContinuing({ players, startQuestionEndsAt: 20_000 }, players, () =>
      FakeSite.view({ ...siteViewOf("Ann", null), savedGames: [savedGameOf()] }),
    );
    await pressAndWait("Decline");
    expect(screen.getByRole("alert").textContent).toBe(
      "You declined the start, so you are no longer in room ABCDEF. You can join it again from your saved games after 2 minutes.",
    );
  });
});

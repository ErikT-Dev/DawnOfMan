import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it, vi } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import { LEFT_ROOM_CODE } from "../shared/LEFT_ROOM_CODE";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { sampleTribe } from "../shared/testing/sampleTribe";
import "./EndedMatchRecord";
import "./HistoryScreen";
import { SiteScreens } from "./SiteScreens";
import { SiteStore } from "./SiteStore";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { ANN_TOKEN, FakeSite } from "./testing/FakeSite";
import { pressButton } from "./testing/pressButton";
import { sampleRecord } from "./testing/sampleRecord";
import { siteViewOf } from "./testing/siteViewOf";

type RoomOfNames = NonNullable<Parameters<typeof siteViewOf>[1]>;
type OpenRoom = { readonly site: FakeSite; readonly rooms: FakeGameRooms };

const ENDED: RoomOfNames = { players: ["Ann", "Bob"], state: "ended" };
const ASKED: RoomOfNames = { ...ENDED, rematchQuestionEndsAt: 20_000 };
const LOBBY = FakeSite.view(siteViewOf("Ann", null));

function matchView(stateVersion: number, winners: PlayerView["winners"]): PlayerView {
  return {
    ...sampleView(stateVersion),
    winners,
    tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, [])],
  };
}

function sendRoom(rooms: FakeGameRooms, change: RoomOfNames): void {
  const { room } = siteViewOf("Ann", change);
  if (room === null) {
    throw new Error("The site view has no room.");
  }
  act(() => {
    rooms.room.deliver({ type: "room_view", protocolVersion: PROTOCOL_VERSION, room });
  });
}

async function openEndedRoom(
  room: RoomOfNames = ENDED,
  winners: PlayerView["winners"] = [1],
): Promise<OpenRoom> {
  const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", room)));
  const rooms = new FakeGameRooms();
  render(
    <SiteScreens
      store={new SiteStore(site)}
      gameParts={rooms.parts}
      humanCheck={null}
      onReload={vi.fn()}
    />,
  );
  await screen.findByText("Connecting to the match.");
  deliverView(rooms, matchView(9, winners));
  sendRoom(rooms, room);
  return { site, rooms };
}

function endOfMatch(): HTMLElement {
  return screen.getByRole("region", { name: "The match is over" });
}

function winnerPictures(): ReadonlyArray<readonly [name: string | null, file: string | null]> {
  return within(endOfMatch())
    .queryAllByRole("img", { name: /^A painted city/u })
    .map((picture) => [picture.getAttribute("alt"), picture.getAttribute("src")]);
}

function playerTexts(): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: "Players in the room" }))
    .getAllByRole("listitem")
    .map((item) => item.textContent);
}

function expectLastSent(rooms: FakeGameRooms, message: Readonly<Record<string, unknown>>): void {
  expect(rooms.room.sentMessages().at(-1)).toMatchObject(message);
}

function isDisabled(name: string): boolean {
  return screen.getByRole("button", { name }).hasAttribute("disabled");
}

describe("the end of the match", () => {
  it("names the winner, who is in the room and who left it", async () => {
    await openEndedRoom();
    expect(endOfMatch().textContent).toContain("The winner is Ann (you).");
    expect(playerTexts()).toEqual(["Ann (you)", "Bob"]);
    const tribes = screen.getByRole("list", { name: "Tribes" });
    expect(within(tribes).getByText("Winner")).toBeDefined();
    expect(within(tribes).queryByText("Waiting")).toBeNull();
    expect(screen.queryByText("Your turn")).toBeNull();
  });

  it.each([
    [[1], [["A painted city for Ann", "/map/winner-blue.webp"]]],
    [[2], [["A painted city for Bob", "/map/winner-red.webp"]]],
    [
      [1, 2],
      [
        ["A painted city for Ann", "/map/winner-beside-blue.webp"],
        ["A painted city for Bob", "/map/winner-beside-red.webp"],
      ],
    ],
    [[], []],
  ] as const)("shows a city in the colour of each winner: seats %j", async (winners, pictures) => {
    await openEndedRoom(ENDED, winners);
    expect(winnerPictures()).toEqual(pictures);
  });

  it("names a player who left and waits for a second player before a rematch", async () => {
    const { rooms } = await openEndedRoom();
    const { room } = siteViewOf("Ann", ENDED);
    sendRoom(rooms, { ...ENDED, players: ["Ann"], matchPlayers: room?.matchPlayers ?? [] });
    expect(playerTexts()).toEqual(["Ann (you)", "BobLeft the room"]);
    expect(isDisabled("Ask for a rematch")).toBe(true);
    expect(endOfMatch().textContent).toContain("A rematch needs at least 2 players in the room.");
  });

  it("offers no rematch and no leaving until the room has noted the end", async () => {
    const { rooms } = await openEndedRoom({ ...ENDED, state: "running" });
    expect(screen.queryByRole("button", { name: "Ask for a rematch" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Leave room" })).toBeNull();
    sendRoom(rooms, ENDED);
    expect(isDisabled("Ask for a rematch")).toBe(false);
    expect(isDisabled("Leave room")).toBe(false);
  });

  it("asks for a rematch, shows who accepted and sends the player's answers", async () => {
    const { rooms } = await openEndedRoom();
    pressButton("Ask for a rematch");
    expectLastSent(rooms, { type: "ask_rematch" });
    expect(isDisabled("Ask for a rematch")).toBe(true);
    sendRoom(rooms, { ...ASKED, accepted: ["Bob"] });
    act(() => {
      rooms.room.deliver({
        type: "accepted",
        protocolVersion: PROTOCOL_VERSION,
        actionId: v.parse(ACTION_ID_SCHEMA, "action-1"),
      });
    });
    expect(playerTexts()).toEqual(["Ann (you)No answer yet", "BobAccepted"]);
    expect(screen.getByRole("timer")).toBeDefined();
    pressButton("Accept");
    expectLastSent(rooms, { type: "answer_rematch", answer: "yes" });
    sendRoom(rooms, { ...ASKED, accepted: ["Ann"] });
    expect(screen.queryByRole("button", { name: "Accept" })).toBeNull();
    expect(endOfMatch().textContent).toContain("You have accepted.");
  });

  it("can decline and says that no rematch started once the question is gone", async () => {
    const { rooms } = await openEndedRoom(ASKED);
    pressButton("Decline");
    expectLastSent(rooms, { type: "answer_rematch", answer: "no" });
    sendRoom(rooms, ENDED);
    expect(endOfMatch().textContent).toContain("No rematch started");
    expect(screen.queryByRole("timer")).toBeNull();
  });

  it.each([
    ["too_many_unfinished_matches", "You already have 3 unfinished matches."],
    ["daily_limit_reached", "You have taken 2,000 actions today. Try again after 00:00 UTC."],
    ["match_start_limit", "You have started 10 matches today. Try again after 00:00 UTC."],
    ["site_game_limit", "Daily game limit reached, try again after 00:00 UTC."],
  ] as const)(
    "shows why the room refused the rematch beside its button: %s",
    async (reason, text) => {
      const { rooms } = await openEndedRoom();
      pressButton("Ask for a rematch");
      act(() => {
        rooms.room.deliver({
          type: "rejected",
          protocolVersion: PROTOCOL_VERSION,
          actionId: v.parse(ACTION_ID_SCHEMA, "action-1"),
          reason,
        });
      });
      expect(within(endOfMatch()).getByRole("alert").textContent).toContain(text);
      expect(isDisabled("Ask for a rematch")).toBe(false);
    },
  );

  it("opens the match record in a window, which stays when a name in it opens a history", async () => {
    const { site } = await openEndedRoom({ ...ENDED, recordId: "record-1" });
    const record = sampleRecord("record-1");
    site.answerWith(() => ({
      ok: true,
      value: { type: "match_record", protocolVersion: PROTOCOL_VERSION, record },
    }));
    pressButton("Match record");
    const window = await screen.findByRole("dialog", { name: "Match record" });
    expect(await within(window).findByRole("table", { name: "Players" })).toBeDefined();
    expect(site.intents.at(-1)).toMatchObject({ type: "open_record", recordId: "record-1" });
    fireEvent.click(within(window).getByRole("link", { name: "Bob" }));
    await screen.findByRole("button", { name: "Back to the match" });
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(fireEvent.keyDown(document.body, { key: "Tab" })).toBe(true);
    pressButton("Back to the match");
    await waitFor(() => {
      expect(screen.queryByRole("button", { name: "Back to the match" })).toBeNull();
    });
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("offers to read a match record again that could not be read", async () => {
    const { site } = await openEndedRoom({ ...ENDED, recordId: "record-1" });
    site.answerWith(() => ({ ok: false, error: "unreachable" }));
    pressButton("Match record");
    const window = await screen.findByRole("dialog", { name: "Match record" });
    fireEvent.click(await within(window).findByRole("button", { name: "Try again" }));
    await act(async () => Promise.resolve());
    expect(site.intentTypes()).toEqual(["open_site", "open_record", "open_record"]);
  });

  it("offers no match record when the match has none", async () => {
    await openEndedRoom();
    expect(screen.queryByRole("button", { name: "Match record" })).toBeNull();
  });

  it("asks inside an open window too", async () => {
    const { rooms } = await openEndedRoom();
    pressButton("Traditions");
    const window = screen.getByRole("dialog", { name: "Traditions" });
    expect(within(window).queryByRole("button", { name: "Accept" })).toBeNull();
    sendRoom(rooms, ASKED);
    expect(within(window).getByRole("button", { name: "Accept" })).toBeDefined();
    expect(screen.getAllByRole("timer")).toHaveLength(1);
  });

  it("names every tribe of a rematch by its new seat from the first moment", async () => {
    const { rooms } = await openEndedRoom();
    deliverView(rooms, matchView(1, null));
    expect(endOfMatch()).toBeDefined();
    const { room } = siteViewOf("Ann", ENDED);
    const seats = [...(room?.matchPlayers ?? [])].reverse();
    sendRoom(rooms, { players: ["Bob", "Ann"], state: "running", matchPlayers: seats });
    expect(screen.queryByRole("region", { name: "The match is over" })).toBeNull();
    const tribes = within(screen.getByRole("list", { name: "Tribes" })).getAllByRole("listitem");
    expect(tribes.map(({ textContent }) => textContent.slice(0, 3))).toEqual(["Bob", "Ann"]);
  });

  it("leaves the room to the lobby without a notice", async () => {
    const { site } = await openEndedRoom();
    site.answerWith(() => LOBBY);
    pressButton("Leave room");
    expect(await screen.findByRole("heading", { name: "Lobby" })).toBeDefined();
    expect(site.intentTypes()).toEqual(["open_site", "leave_room"]);
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("says that the room was closed when it ends by itself", async () => {
    const { site, rooms } = await openEndedRoom();
    site.answerWith(() => LOBBY);
    await act(async () => {
      rooms.room.dropConnection(LEFT_ROOM_CODE);
      await Promise.resolve();
    });
    expect(screen.getByRole("alert").textContent).toBe(
      "You are no longer in room ABCDEF: its match is over, and the room was closed or you left it in another tab.",
    );
  });
});

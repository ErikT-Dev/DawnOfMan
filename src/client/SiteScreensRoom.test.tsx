import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { LEFT_ROOM_CODE } from "../shared/LEFT_ROOM_CODE";
import { OPENED_ELSEWHERE_CODE } from "../shared/OPENED_ELSEWHERE_CODE";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { RoomViewMessage } from "../shared/RoomViewMessage";
import { MATCH_CLOSED_CODE } from "../shared/MATCH_CLOSED_CODE";
import { START_NOT_ACCEPTED_CODE } from "../shared/START_NOT_ACCEPTED_CODE";
import { TOO_MANY_REJECTIONS_CODE } from "../shared/TOO_MANY_REJECTIONS_CODE";
import { replaceAddressHash } from "./replaceAddressHash";
import { SiteScreens } from "./SiteScreens";
import { SiteStore } from "./SiteStore";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { ANN_TOKEN, FakeSite } from "./testing/FakeSite";
import { siteViewOf } from "./testing/siteViewOf";

type RoomOfNames = NonNullable<Parameters<typeof siteViewOf>[1]>;

const FULL: RoomOfNames = { players: ["Ann", "Bob"], startQuestionEndsAt: 20_000 };
const LOBBY = FakeSite.view(siteViewOf("Ann", null));

async function openRoom(room: RoomOfNames = {}): Promise<{
  readonly site: FakeSite;
  readonly rooms: FakeGameRooms;
  readonly reload: () => void;
}> {
  const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(siteViewOf("Ann", room)));
  const rooms = new FakeGameRooms();
  const reload = vi.fn();
  render(
    <SiteScreens
      store={new SiteStore(site)}
      gameParts={rooms.parts}
      humanCheck={null}
      onReload={reload}
    />,
  );
  await screen.findByRole("heading", { name: "Waiting room" });
  act(() => {
    rooms.room.open();
  });
  return { site, rooms, reload };
}

function roomMessage(change: RoomOfNames): RoomViewMessage {
  const { room } = siteViewOf("Ann", change);
  if (room === null) {
    throw new Error("The site view has no room.");
  }
  return { type: "room_view", protocolVersion: PROTOCOL_VERSION, room };
}

function sendRoom(rooms: FakeGameRooms, change: RoomOfNames): void {
  act(() => {
    rooms.room.deliver(roomMessage(change));
  });
}

async function closeWith(rooms: FakeGameRooms, code: number): Promise<void> {
  await act(async () => {
    rooms.room.dropConnection(code);
    await Promise.resolve();
  });
}

describe("SiteScreens in a waiting room", () => {
  it("shows each change the room sends without asking the site again", async () => {
    const { site, rooms } = await openRoom();
    expect(rooms.openedRoomCodes).toEqual(["ABCDEF"]);
    sendRoom(rooms, { players: ["Ann", "Bob"], size: 3 });
    expect(screen.getByRole("heading", { name: "Players (2 of 3)" })).toBeDefined();
    sendRoom(rooms, FULL);
    expect(screen.getByRole("button", { name: "Accept" })).toBeDefined();
    expect(site.intentTypes()).toEqual(["open_site"]);
  });

  it("goes into the match on the connection of the waiting room", async () => {
    const { rooms } = await openRoom(FULL);
    act(() => {
      rooms.room.deliver({
        type: "view",
        protocolVersion: PROTOCOL_VERSION,
        serverTime: 0,
        view: sampleView(1),
      });
    });
    sendRoom(rooms, { ...FULL, state: "running", startQuestionEndsAt: null });
    expect(await screen.findByRole("heading", { name: "Round 1" })).toBeDefined();
    expect(rooms.room.opened).toHaveLength(1);
    expect(rooms.room.latest().isClosedByClient).toBe(false);
  });

  it("keeps the room the connection sent when an older answer of the site comes later", async () => {
    const { site, rooms } = await openRoom(FULL);
    site.answerWith(() => {
      rooms.room.deliver(roomMessage({ ...FULL, state: "running", startQuestionEndsAt: null }));
      return FakeSite.view(siteViewOf("Ann", { ...FULL, accepted: ["Ann"] }));
    });
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    await act(async () => Promise.resolve());
    expect(site.intentTypes()).toEqual(["open_site", "answer_start"]);
    expect(screen.queryByRole("heading", { name: "Waiting room" })).toBeNull();
  });

  it("gives no notice when the room closes on the player's own request", async () => {
    const { site, rooms } = await openRoom(FULL);
    site.answerWith(() => {
      rooms.room.dropConnection(LEFT_ROOM_CODE);
      return LOBBY;
    });
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    await act(async () => Promise.resolve());
    expect(screen.getByRole("heading", { name: "Lobby" })).toBeDefined();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("stays connected while an account page is open", async () => {
    const { rooms } = await openRoom();
    act(() => {
      replaceAddressHash("#account");
    });
    expect(rooms.room.latest().isClosedByClient).toBe(false);
    act(() => {
      replaceAddressHash("#");
    });
    expect(rooms.room.opened).toHaveLength(1);
  });

  it("says so while the connection is lost and shows the room again after it", async () => {
    const { rooms } = await openRoom();
    act(() => {
      rooms.room.dropConnection();
    });
    expect(screen.getByRole("status").textContent).toBe("The connection was lost. Reconnecting.");
    act(() => {
      rooms.room.runRetries();
      rooms.room.open();
    });
    expect(screen.queryByRole("status")).toBeNull();
    sendRoom(rooms, FULL);
    expect(screen.getByRole("heading", { name: "Players (2 of 2)" })).toBeDefined();
  });

  it("asks for a reload when the room speaks another protocol version", async () => {
    const { rooms, reload } = await openRoom();
    act(() => {
      rooms.room.deliver({
        type: "rejected",
        protocolVersion: PROTOCOL_VERSION,
        actionId: null,
        reason: "wrong_protocol_version",
      });
    });
    fireEvent.click(screen.getByRole("button", { name: "Reload" }));
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it.each([
    {
      code: LEFT_ROOM_CODE,
      text: "You are no longer in room ABCDEF: your connection to it was closed for 10 seconds, or you left it in another tab. You can join it again at once with its code.",
    },
    {
      code: START_NOT_ACCEPTED_CODE,
      text: "You did not accept the start in time, so you are no longer in room ABCDEF. You can join it again with its code after 2 minutes.",
    },
    {
      code: MATCH_CLOSED_CODE,
      text: "The match in room ABCDEF was closed, by a vote or because every player was away for 5 minutes. It is kept as a saved game.",
    },
  ])("shows the lobby and why when the room closes with $code", async ({ code, text }) => {
    const { site, rooms } = await openRoom(FULL);
    site.answerWith(() => LOBBY);
    await closeWith(rooms, code);
    expect(screen.getByRole("heading", { name: "Lobby" })).toBeDefined();
    expect(screen.getByRole("alert").textContent).toBe(text);
    expect(rooms.room.retries).toEqual([]);
    expect(rooms.room.opened).toHaveLength(1);
    expect(site.intentTypes()).toEqual(["open_site", "open_site"]);
  });

  it("follows the room the player is in now when another window took them there", async () => {
    const { site, rooms } = await openRoom();
    site.answerWith(() => FakeSite.view(siteViewOf("Ann", { code: "GHJKMN" })));
    await closeWith(rooms, LEFT_ROOM_CODE);
    expect(screen.getByRole("definition").textContent).toBe("GHJKMN");
    expect(rooms.openedRoomCodes).toEqual(["ABCDEF", "GHJKMN"]);
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it.each([
    {
      code: OPENED_ELSEWHERE_CODE,
      heading: "This room was opened somewhere else.",
      button: "Take it back",
    },
    {
      code: TOO_MANY_REJECTIONS_CODE,
      heading: "The connection to the room was closed.",
      button: "Connect again",
    },
  ])("waits for the player to go on after it closes with $code", async (closing) => {
    const { site, rooms } = await openRoom();
    await closeWith(rooms, closing.code);
    expect(screen.getByRole("heading", { name: closing.heading })).toBeDefined();
    expect(screen.queryByRole("heading", { name: "Waiting room" })).toBeNull();
    expect(rooms.room.retries).toEqual([]);
    expect(rooms.room.opened).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: closing.button }));
    await act(async () => Promise.resolve());
    expect(screen.getByRole("heading", { name: "Waiting room" })).toBeDefined();
    expect(rooms.room.opened).toHaveLength(2);
    expect(site.intentTypes()).toEqual(["open_site", "open_site"]);
  });

  it("sends none of the unanswered moves again when a match is taken back", async () => {
    const { rooms } = await openRoom(FULL);
    sendRoom(rooms, { ...FULL, state: "running", startQuestionEndsAt: null });
    act(() => {
      rooms.room.deliver({
        type: "view",
        protocolVersion: PROTOCOL_VERSION,
        serverTime: 0,
        view: sampleView(1),
      });
    });
    fireEvent.click(await screen.findByRole("button", { name: "End turn" }));
    await closeWith(rooms, TOO_MANY_REJECTIONS_CODE);
    fireEvent.click(screen.getByRole("button", { name: "Connect again" }));
    act(() => {
      rooms.room.open();
    });
    expect(rooms.room.latest().sent).toEqual([]);
  });

  it("shows the lobby when the player has left the room in the other tab", async () => {
    const { site, rooms } = await openRoom();
    await closeWith(rooms, OPENED_ELSEWHERE_CODE);
    site.answerWith(() => LOBBY);
    fireEvent.click(screen.getByRole("button", { name: "Take it back" }));
    await act(async () => Promise.resolve());
    expect(screen.getByRole("heading", { name: "Lobby" })).toBeDefined();
  });
});

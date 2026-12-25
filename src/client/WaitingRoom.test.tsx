import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { SiteIntent } from "../shared/SiteIntent";
import type { SiteAnswer } from "./SiteAnswer";
import { QuestionTimeLeft } from "./QuestionTimeLeft";
import { FakeSite } from "./testing/FakeSite";
import { openSiteAt } from "./testing/openSiteAt";
import { pressButton } from "./testing/pressButton";
import { listedPlayers } from "./testing/listedPlayers";
import { siteOfAnn } from "./testing/siteOfAnn";
import { siteViewOf } from "./testing/siteViewOf";

type RoomOfNames = NonNullable<Parameters<typeof siteViewOf>[1]>;

const LOBBY = FakeSite.view(siteViewOf("Ann", null));
const ASKED: RoomOfNames = {
  players: ["Bob", "Ann", "Cid"],
  size: 3,
  startQuestionEndsAt: 20_000,
};

async function openWaitingRoom(
  room: RoomOfNames,
  answer: (intent: SiteIntent) => SiteAnswer = () => LOBBY,
): Promise<FakeSite> {
  const site = siteOfAnn(siteViewOf("Ann", room), answer);
  openSiteAt("", site);
  await screen.findByRole("heading", { name: "Waiting room" });
  return site;
}

async function pressAndWait(name: string): Promise<void> {
  pressButton(name);
  await act(async () => Promise.resolve());
}

describe("the waiting room", () => {
  it("marks the owner, shows the free places and says how many players are missing", async () => {
    await openWaitingRoom({ players: ["Ann", "Bob"], size: 4 });
    expect(listedPlayers()).toEqual(["Ann (you)Owner", "Bob", "Free place", "Free place"]);
    expect(screen.getByText("Waiting for 2 more players.")).toBeDefined();
    expect(screen.queryByRole("button", { name: "Accept" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Decline" })).toBeNull();
  });

  it("says that the site's matches of the day are used up when they hold a full room back", async () => {
    await openWaitingRoom({ players: ["Ann", "Bob"], isHeldBack: true });
    expect(screen.getByText("Daily game limit reached, try again after 00:00 UTC.")).toBeDefined();
    expect(screen.getByText(/^Everyone keeps their place\./u)).toBeDefined();
    expect(screen.queryByText(/^Waiting for/u)).toBeNull();
    expect(screen.queryByRole("button", { name: "Accept" })).toBeNull();
  });

  it("says whether the room is public or private", async () => {
    await openWaitingRoom({ isPublic: true });
    expect(screen.getByText(/^A public room\./u)).toBeDefined();
    expect(screen.queryByText(/^A private room\./u)).toBeNull();
  });

  it("lets the owner change the size to any that holds its players", async () => {
    const room: RoomOfNames = { players: ["Ann", "Bob", "Cid"], size: 4 };
    const site = await openWaitingRoom(room, () =>
      FakeSite.view(siteViewOf("Ann", { ...room, size: 3 })),
    );
    expect(screen.getByRole("button", { name: "2 players" })).toHaveProperty("disabled", true);
    expect(screen.getByRole("button", { name: "4 players", pressed: true })).toBeDefined();
    await pressAndWait("3 players");
    expect(site.intents.at(-1)).toMatchObject({ type: "set_room_size", code: "ABCDEF", size: 3 });
    expect(screen.getByRole("heading", { name: "Players (3 of 3)" })).toBeDefined();
  });

  it("offers the size to nobody but the owner", async () => {
    await openWaitingRoom({ players: ["Bob", "Ann"], size: 3 });
    expect(screen.queryByRole("group", { name: "Room size" })).toBeNull();
  });

  it("goes to the lobby without a notice when the player leaves", async () => {
    const site = await openWaitingRoom({});
    await pressAndWait("Leave room");
    expect(site.intents.at(-1)).toMatchObject({ type: "leave_room", code: "ABCDEF" });
    expect(screen.getByRole("heading", { name: "Lobby" })).toBeDefined();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("tells a player who declined when they can join the room again", async () => {
    const site = await openWaitingRoom(ASKED);
    await pressAndWait("Decline");
    expect(site.intents.at(-1)).toMatchObject({ type: "answer_start", answer: "no" });
    expect(screen.getByRole("heading", { name: "Lobby" })).toBeDefined();
    expect(screen.getByRole("alert").textContent).toBe(
      "You declined the start, so you are no longer in room ABCDEF. You can join it again with its code after 2 minutes.",
    );
  });

  it("stays in the room and says why when a declining comes too late", async () => {
    await openWaitingRoom(ASKED, () => FakeSite.rejected("no_question_open"));
    await pressAndWait("Decline");
    expect(screen.getByRole("heading", { name: "Waiting room" })).toBeDefined();
    expect(screen.getByRole("alert").textContent).toBe("There is no question to answer.");
  });

  it("still lets a player who accepted decline", async () => {
    await openWaitingRoom({ ...ASKED, accepted: ["Ann"] });
    expect(listedPlayers()).toEqual([
      "BobOwnerNo answer yet",
      "Ann (you)Accepted",
      "CidNo answer yet",
    ]);
    expect(screen.queryByRole("button", { name: "Accept" })).toBeNull();
    expect(screen.getByRole("button", { name: "Decline" })).toBeDefined();
  });

  it("asks nothing more once everyone has accepted", async () => {
    await openWaitingRoom({ ...ASKED, accepted: ["Ann", "Bob", "Cid"] });
    expect(screen.getByText("Everyone has accepted. The match is starting.")).toBeDefined();
    expect(screen.queryByRole("button", { name: "Decline" })).toBeNull();
    expect(screen.queryByRole("timer")).toBeNull();
  });
});

describe("the seconds of the start question", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("count down by the server's time and stop at 0", () => {
    vi.useFakeTimers({ now: 100_000 });
    render(<QuestionTimeLeft endsAt={62_000} clockOffsetMs={-60_000} />);
    const timer = screen.getByRole("timer");
    expect(timer.textContent).toBe("22 seconds left");
    act(() => {
      vi.advanceTimersByTime(21_000);
    });
    expect(timer.textContent).toBe("1 second left");
    act(() => {
      vi.advanceTimersByTime(5_000);
    });
    expect(timer.textContent).toBe("0 seconds left");
  });

  it("start from the server's time when the browser's clock is wrong", async () => {
    await openWaitingRoom({ ...ASKED, serverTime: 5_000 });
    expect(screen.getByRole("timer").textContent).toBe("15 seconds left");
  });
});

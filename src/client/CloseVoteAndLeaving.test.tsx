import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { CloseVoteView } from "../shared/CloseVoteView";
import { LEFT_ROOM_CODE } from "../shared/LEFT_ROOM_CODE";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { SiteScreens } from "./SiteScreens";
import { SiteStore } from "./SiteStore";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { ANN_TOKEN, FakeSite } from "./testing/FakeSite";
import { pressButton } from "./testing/pressButton";
import { siteViewOf } from "./testing/siteViewOf";
import { whyNotOf } from "./testing/whyNotOf";

type OpenMatch = { readonly site: FakeSite; readonly rooms: FakeGameRooms };

const PLAYERS = ["Ann", "Bob", "Cat"];
const BOBS_VOTE: CloseVoteView = {
  calledBy: "Bob",
  askedCount: 2,
  yesCount: 0,
  endsAt: Date.now() + 60_000,
  mustAnswer: true,
};

function matchOf(leavers: ReadonlyArray<number>, change: Partial<PlayerView> = {}): PlayerView {
  return {
    ...sampleView(1),
    turn: 2,
    tribes: ([1, 2, 3] as const).map((seat) =>
      sampleTribe(seat, [], { hasLeft: leavers.includes(seat) }),
    ),
    ...change,
  };
}

function matchRoom(closeVote: CloseVoteView | null, state: "running" | "ended" = "running") {
  return siteViewOf("Ann", { players: PLAYERS, state, closeVote });
}

function showVote(
  { rooms }: OpenMatch,
  closeVote: CloseVoteView | null,
  calledCloseVoteInRound: number | null = null,
): void {
  const { room } = matchRoom(closeVote);
  if (room === null) {
    throw new Error("The site view has no room.");
  }
  act(() => {
    rooms.room.deliver({
      type: "room_view",
      protocolVersion: PROTOCOL_VERSION,
      room: { ...room, calledCloseVoteInRound },
    });
  });
}

async function openMatch(
  view: PlayerView,
  state: "running" | "ended" = "running",
): Promise<OpenMatch> {
  const site = new FakeSite(ANN_TOKEN, () => FakeSite.view(matchRoom(null, state)));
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
  deliverView(rooms, view);
  return { site, rooms };
}

async function pressAndWait(name: string): Promise<void> {
  pressButton(name);
  await act(async () => {
    await Promise.resolve();
  });
}

function vote(): HTMLElement {
  return screen.getByRole("region", { name: "Close the match?" });
}

describe("the vote to close the match", () => {
  it("is called from the game menu, which then closes", async () => {
    const { site } = await openMatch(matchOf([]));
    pressButton("Menu");
    await pressAndWait("Close match");
    expect(site.intents.at(-1)).toMatchObject({ type: "call_close_vote", code: "ABCDEF" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("shows who called it, the yes answers and the time left, and sends a yes", async () => {
    const match = await openMatch(matchOf([]));
    showVote(match, BOBS_VOTE);
    expect(vote().textContent).toContain("Bob called a vote to close the match");
    expect(vote().textContent).toContain("0 of 2 players asked said yes.");
    expect(within(vote()).getByRole("timer")).toBeDefined();
    await pressAndWait("Yes, close it");
    expect(match.site.intents.at(-1)).toMatchObject({ type: "answer_close_vote", answer: "yes" });
    showVote(match, { ...BOBS_VOTE, yesCount: 1, mustAnswer: false });
    expect(vote().textContent).toContain("1 of 2 players asked said yes.");
    expect(within(vote()).queryByRole("button")).toBeNull();
  });

  it("sends a no and is gone when the vote ends", async () => {
    const match = await openMatch(matchOf([]));
    showVote(match, BOBS_VOTE);
    await pressAndWait("No, play on");
    expect(match.site.intents.at(-1)).toMatchObject({ type: "answer_close_vote", answer: "no" });
    showVote(match, null);
    expect(screen.queryByRole("region", { name: "Close the match?" })).toBeNull();
  });

  it("tells its caller so and asks them nothing", async () => {
    const match = await openMatch(matchOf([]));
    showVote(match, { ...BOBS_VOTE, calledBy: "Ann", askedCount: 1, mustAnswer: false });
    expect(vote().textContent).toContain("You called a vote to close the match");
    expect(vote().textContent).toContain("0 of 1 player asked said yes.");
    expect(within(vote()).queryByRole("button")).toBeNull();
  });

  it("shows inside an open window, and only there", async () => {
    const match = await openMatch(matchOf([]));
    pressButton("Menu");
    showVote(match, BOBS_VOTE);
    const menu = screen.getByRole("dialog", { name: "Game menu" });
    expect(within(menu).getByRole("button", { name: "Yes, close it" })).toBeDefined();
    expect(screen.getAllByRole("timer")).toHaveLength(1);
    expect(whyNotOf("Close match")).toBe("A vote to close the match is already open.");
  });

  it("is greyed out once the player has called one in this round", async () => {
    const match = await openMatch(matchOf([]));
    showVote(match, null, 1);
    pressButton("Menu");
    expect(whyNotOf("Close match")).toBe("You have already called a vote this round.");
  });

  it("shows why it was refused until the player dismisses that", async () => {
    const { site } = await openMatch(matchOf([]));
    site.answerWith(() => FakeSite.rejected("vote_limit"));
    pressButton("Menu");
    await pressAndWait("Close match");
    expect(screen.getByRole("alert").textContent).toBe(
      "You have already called a vote in this round. You can call one again next round.",
    );
    pressButton("Dismiss");
    expect(screen.queryByRole("alert")).toBeNull();
  });
});

describe("leaving the match", () => {
  it("asks first and leaves only on the answer", async () => {
    const { site } = await openMatch(matchOf([]));
    pressButton("Menu");
    pressButton("Leave match");
    const question = screen.getByRole("dialog", { name: "Leave this match?" });
    expect(question.textContent).toContain("You leave it for good");
    expect(site.intentTypes()).not.toContain("leave_match");
    await pressAndWait("Leave for good");
    expect(site.intents.at(-1)).toMatchObject({ type: "leave_match", code: "ABCDEF" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("shows a player who left the chat and a way back to the lobby, and no actions", async () => {
    const match = await openMatch(matchOf([1]));
    const left = screen.getByRole("region", { name: "You left the match" });
    expect(screen.getByRole("button", { name: "Close chat" })).toBeDefined();
    expect(screen.queryByRole("button", { name: "End turn" })).toBeNull();
    expect(screen.queryByRole("button", { name: "1 experience: +1 Morale" })).toBeNull();
    showVote(match, { ...BOBS_VOTE, mustAnswer: false });
    expect(screen.queryByRole("region", { name: "Close the match?" })).toBeNull();
    pressButton("Menu");
    expect(screen.queryByRole("button", { name: "Leave match" })).toBeNull();
    pressButton("Close");
    match.site.answerWith(() => FakeSite.view(siteViewOf("Ann", null)));
    fireEvent.click(within(left).getByRole("button", { name: "Back to lobby" }));
    expect(await screen.findByRole("heading", { name: "Lobby" })).toBeDefined();
    expect(match.site.intentTypes()).toContain("leave_room");
  });

  it("does not offer the way back into a room whose match goes on without the player", async () => {
    const { site, rooms } = await openMatch(matchOf([1]));
    site.answerWith(() => FakeSite.view(siteViewOf("Ann", null)));
    await act(async () => {
      rooms.room.dropConnection(LEFT_ROOM_CODE);
      await Promise.resolve();
    });
    expect(screen.getByRole("alert").textContent).toBe(
      "You are no longer in room ABCDEF: its match was closed or is over, or you left the room in another tab.",
    );
  });

  it("marks one and two tribes that left in the tribes panel", async () => {
    const { rooms } = await openMatch(matchOf([3]));
    function marks(): ReadonlyArray<boolean> {
      return within(screen.getByRole("list", { name: "Tribes" }))
        .getAllByRole("listitem")
        .map((card) => within(card).queryByText("Left") !== null);
    }
    expect(marks()).toEqual([false, false, true]);
    deliverView(rooms, { ...matchOf([1, 3]), stateVersion: 2 });
    expect(marks()).toEqual([true, false, true]);
  });

  it("says that the last player left won, also to a player who left", async () => {
    await openMatch(matchOf([1, 3], { winners: [2] }), "ended");
    const end = screen.getByRole("region", { name: "The match is over" });
    expect(end.textContent).toContain("The winner is Bob: every other player left the match.");
    expect(screen.queryByRole("region", { name: "You left the match" })).toBeNull();
    expect(within(end).getByRole("button", { name: "Leave room" })).toBeDefined();
  });

  it("says that nobody won a match every player left", async () => {
    await openMatch(matchOf([1, 2, 3], { winners: [] }), "ended");
    expect(screen.getByRole("region", { name: "The match is over" }).textContent).toContain(
      "Every player left the match, so nobody won it.",
    );
  });
});
